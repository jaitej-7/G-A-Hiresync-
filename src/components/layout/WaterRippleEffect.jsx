import { useEffect, useRef } from "react";
export const WaterRippleEffect = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const feImageEl = document.getElementById("hero-water-feimage");
    const feDispEl = document.getElementById("hero-water-disp");
    const refractionOverlay = document.getElementById("hero-water-refraction-layer");
    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;
    const RESOLUTION = 4;
    const DAMPING = 0.975;
    const CLIPPING = 5;
    const EVOLVE_THRESHOLD = 0.015;
    const LIGHT_REFRACTION = 9;
    const LIGHT_REFLECTION = 0.14;
    const parent = canvas.parentElement;
    let viewW = parent ? parent.clientWidth : window.innerWidth;
    let viewH = parent ? parent.clientHeight : window.innerHeight;
    let simW = Math.max(16, Math.ceil(viewW / RESOLUTION));
    let simH = Math.max(16, Math.ceil(viewH / RESOLUTION));
    let depthMap1 = new Float32Array(simW * simH);
    let depthMap2 = new Float32Array(simW * simH);
    let imgData = offCtx.createImageData(simW, simH);
    const createRadialBrush = (radius) => {
      const size = radius * 2 + 1;
      const data = new Float32Array(size * size);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - radius;
          const dy = y - radius;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist <= radius) {
            data[y * size + x] = 1 - dist / radius;
          }
        }
      }
      return { size, data };
    };
    const hoverBrush = createRadialBrush(3);
    const clickBrush = createRadialBrush(6);
    const resize = () => {
      const container = canvas.parentElement;
      viewW = container ? container.clientWidth : window.innerWidth;
      viewH = container ? container.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      simW = Math.max(16, Math.ceil(viewW / RESOLUTION));
      simH = Math.max(16, Math.ceil(viewH / RESOLUTION));
      offscreen.width = simW;
      offscreen.height = simH;
      depthMap1 = new Float32Array(simW * simH);
      depthMap2 = new Float32Array(simW * simH);
      imgData = offCtx.createImageData(simW, simH);
    };
    resize();
    const resizeObserver = typeof ResizeObserver !== "undefined" && parent ? new ResizeObserver(resize) : null;
    if (resizeObserver && parent) {
      resizeObserver.observe(parent);
    }
    let animationFrameId = null;
    let isRunning = false;
    let evolving = false;
    let lastMoveTime = 0;
    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      isRunning = false;
    };
    const startLoop = () => {
      if (isRunning || document.hidden) return;
      isRunning = true;
      animationFrameId = requestAnimationFrame(drawNextFrame);
    };
    const touchWater = (clientX, clientY, pressure, brush) => {
      if (document.hidden) return;
      const rect = canvas.getBoundingClientRect();
      if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
        return;
      }
      const sx = Math.floor((clientX - rect.left) / RESOLUTION) - Math.floor(brush.size / 2);
      const sy = Math.floor((clientY - rect.top) / RESOLUTION) - Math.floor(brush.size / 2);
      for (let j = 0; j < brush.size; j++) {
        const y = sy + j;
        if (y < 1 || y >= simH - 1) continue;
        const row = y * simW;
        const bRow = j * brush.size;
        for (let i = 0; i < brush.size; i++) {
          const x = sx + i;
          if (x < 1 || x >= simW - 1) continue;
          const val = brush.data[bRow + i];
          if (val > 0) {
            depthMap1[row + x] -= val * pressure;
          }
        }
      }
      evolving = true;
      startLoop();
    };
    const drawNextFrame = () => {
      if (document.hidden || !evolving) {
        if (feDispEl) feDispEl.setAttribute("scale", "0");
        if (refractionOverlay) refractionOverlay.style.backdropFilter = "none";
        ctx.clearRect(0, 0, viewW, viewH);
        stopLoop();
        return;
      }
      evolving = false;
      for (let y = 1; y < simH - 1; y++) {
        const row = y * simW;
        for (let x = 1; x < simW - 1; x++) {
          const idx = row + x;
          let val = (depthMap1[idx - 1] + depthMap1[idx + 1] + depthMap1[idx - simW] + depthMap1[idx + simW]) * 0.5 - depthMap2[idx];
          val *= DAMPING;
          if (val > CLIPPING) val = CLIPPING;
          else if (val < -CLIPPING) val = -CLIPPING;
          if (val > EVOLVE_THRESHOLD || val < -EVOLVE_THRESHOLD) {
            evolving = true;
          }
          depthMap2[idx] = val;
        }
      }
      const tmp = depthMap1;
      depthMap1 = depthMap2;
      depthMap2 = tmp;
      const pixels = imgData.data;
      for (let y = 0; y < simH; y++) {
        const row = y * simW;
        for (let x = 0; x < simW; x++) {
          const idx = row + x;
          const strength = depthMap1[idx];
          const p = idx * 4;
          const absS = strength < 0 ? -strength : strength;
          if (absS < 8e-3) {
            pixels[p + 3] = 0;
            continue;
          }
          const rx = x + Math.round(strength * LIGHT_REFRACTION);
          const ry = y + Math.round(strength * LIGHT_REFRACTION);
          const cx = rx < 0 ? 0 : rx >= simW ? simW - 1 : rx;
          const cy = ry < 0 ? 0 : ry >= simH ? simH - 1 : ry;
          const refracted = depthMap1[cy * simW + cx];
          const shade = strength * LIGHT_REFLECTION;
          const isCrest = strength > 0;
          pixels[p] = isCrest ? 125 : 59;
          pixels[p + 1] = isCrest ? 211 : 130;
          pixels[p + 2] = 252;
          const alpha = Math.min(85, Math.round((absS * 0.45 + Math.abs(refracted) * 0.25 + Math.abs(shade)) * 55));
          pixels[p + 3] = alpha;
        }
      }
      offCtx.putImageData(imgData, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(offscreen, 0, 0, viewW, viewH);
      if (feImageEl && feDispEl && refractionOverlay) {
        feImageEl.setAttribute("href", offscreen.toDataURL("image/png"));
        feDispEl.setAttribute("scale", "22");
        refractionOverlay.style.backdropFilter = "url(#hero-water-refraction)";
      }
      if (evolving) {
        animationFrameId = requestAnimationFrame(drawNextFrame);
      } else {
        depthMap1.fill(0);
        depthMap2.fill(0);
        if (feDispEl) feDispEl.setAttribute("scale", "0");
        if (refractionOverlay) refractionOverlay.style.backdropFilter = "none";
        ctx.clearRect(0, 0, viewW, viewH);
        stopLoop();
      }
    };
    const handlePointerMove = (e) => {
      if (e.pointerType === "touch" || document.hidden) return;
      const now = performance.now();
      if (now - lastMoveTime < 20) return;
      lastMoveTime = now;
      touchWater(e.clientX, e.clientY, 1.15, hoverBrush);
    };
    const handlePointerDown = (e) => {
      if (document.hidden) return;
      touchWater(e.clientX, e.clientY, 2.2, clickBrush);
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        evolving = false;
        depthMap1.fill(0);
        depthMap2.fill(0);
        ctx.clearRect(0, 0, viewW, viewH);
        stopLoop();
      }
    };
    const handleMotionChange = (e) => {
      if (e.matches) {
        evolving = false;
        depthMap1.fill(0);
        depthMap2.fill(0);
        ctx.clearRect(0, 0, viewW, viewH);
        stopLoop();
      }
    };
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      stopLoop();
    };
  }, []);
  return <><svg className="hidden" aria-hidden="true"><defs><filter id="hero-water-refraction" x="0%" y="0%" width="100%" height="100%"><feImage
    id="hero-water-feimage"
    x="0"
    y="0"
    width="100%"
    height="100%"
    preserveAspectRatio="none"
    result="waveMap"
  /><feDisplacementMap
    id="hero-water-disp"
    in="SourceGraphic"
    in2="waveMap"
    scale="0"
    xChannelSelector="R"
    yChannelSelector="G"
  /></filter></defs></svg><div
    id="hero-water-refraction-layer"
    aria-hidden="true"
    className="absolute inset-0 w-full h-full pointer-events-none select-none z-20"
  /><canvas
    ref={canvasRef}
    aria-hidden="true"
    className="absolute inset-0 w-full h-full pointer-events-none select-none z-20"
  /></>;
};
export default WaterRippleEffect;
