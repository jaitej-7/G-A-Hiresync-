import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { PET_STATES, pickBubbleText, pickWeightedRandomState } from "./PetBehaviors";
import { PetAnimationController } from "./PetAnimations";
import "./Pet.css";

export const Pet = () => {
  const canvasWrapRef = useRef(null);
  const [bubble, setBubble] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pos, setPos] = useState({ left: null, bottom: 12 });

  const stateRef = useRef({
    petState: PET_STATES.IDLE,
    hovered: false,
    dragging: false,
    clickCount: 0,
    lastClickTime: 0,
    lastActivityTime: Date.now(),
    controller: null,
    mixer: null,
    reducedMotion: false,
  });

  const showBubble = (text, duration = 2200) => {
    if (!text) return;
    setBubble(text);
    window.clearTimeout(stateRef.current.bubbleTimer);
    stateRef.current.bubbleTimer = window.setTimeout(() => {
      setBubble(null);
    }, duration);
  };

  const triggerState = (nextState, bubbleOverride = null) => {
    const s = stateRef.current;
    if (!s.controller || s.reducedMotion) return;
    s.petState = nextState;
    s.lastActivityTime = Date.now();

    const text = bubbleOverride || pickBubbleText(nextState);
    if (text) showBubble(text);

    s.controller.playState(nextState, () => {
      if (s.petState === nextState && nextState !== PET_STATES.SLEEPING) {
        s.petState = PET_STATES.IDLE;
        s.controller.playState(PET_STATES.IDLE);
      }
    });
  };

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches || false;
    stateRef.current.reducedMotion = prefersReduced;

    const getFloorBottom = () => {
      const footer = document.querySelector("footer");
      if (!footer) return 12;
      const rect = footer.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        return Math.max(12, window.innerHeight - rect.top + 8);
      }
      return 12;
    };

    // Default resting position near bottom-left (away from right-side chatbot)
    setPos({ left: 16, bottom: getFloorBottom() });

    // Three.js Scene, Camera, Transparent Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 150;
    const height = container.clientHeight || 150;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 3.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Clean Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(2.5, 4.5, 3.5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.65);
    rimLight.position.set(-3, 2, -2);
    scene.add(rimLight);

    // Raycaster for 3D mesh hit detection
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let botRoot = null;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      "/models/mini_bot.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Auto-fit & center while preserving original materials & proportions
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 1.5 / maxDim;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        let meshIdx = 0;
        model.traverse((child) => {
          if (!child.isMesh || !child.material) return;
          const mat = child.material.clone();
          const name = `${child.name} ${mat.name || ""}`.toLowerCase();

          if (name.includes("eye") || name.includes("screen") || name.includes("visor") || name.includes("light") || name.includes("glow")) {
            mat.color = new THREE.Color("#38bdf8");
            mat.emissive = new THREE.Color("#0ea5e9");
            mat.emissiveIntensity = 1.6;
            mat.roughness = 0.15;
          } else if (name.includes("dark") || name.includes("joint") || name.includes("wheel") || name.includes("neck") || name.includes("black")) {
            mat.color = new THREE.Color("#0f172a");
            mat.roughness = 0.72;
            mat.metalness = 0.1;
          } else if (meshIdx % 2 === 0) {
            // Matte G A Hiresync Navy
            mat.color = new THREE.Color("#002266");
            mat.roughness = 0.68;
            mat.metalness = 0.05;
          } else {
            // Matte Soft White
            mat.color = new THREE.Color("#f1f5f9");
            mat.roughness = 0.65;
            mat.metalness = 0.04;
          }

          child.material = mat;
          child.castShadow = true;
          child.receiveShadow = true;
          meshIdx += 1;
        });

        botRoot = new THREE.Group();
        botRoot.add(model);
        scene.add(botRoot);

        // Reuse embedded GLB animation if present
        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          const action = mixer.clipAction(gltf.animations[0]);
          action.play();
          stateRef.current.mixer = mixer;
        }

        const controller = new PetAnimationController(botRoot, 0);
        stateRef.current.controller = controller;

        // Entrance jump when website loads
        if (!prefersReduced) {
          triggerState(PET_STATES.JUMPING, "Hey!");
        }
      },
      undefined,
      (err) => {
        console.error("Failed to load /models/mini_bot.glb:", err);
      }
    );

    // Pointer & Raycasting helpers
    const hitTestBot = (clientX, clientY) => {
      if (!botRoot) return false;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      return raycaster.intersectObject(botRoot, true).length > 0;
    };

    const onWindowMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const petCenterX = rect.left + rect.width / 2;
      const petCenterY = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - petCenterX) / (window.innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, -(e.clientY - petCenterY) / (window.innerHeight * 0.45)));
      stateRef.current.controller?.setPointerLook(nx, ny);

      if (stateRef.current.dragging) {
        const nextLeft = Math.max(8, Math.min(window.innerWidth - 158, e.clientX - 75));
        const nextBottom = Math.max(8, Math.min(window.innerHeight - 158, window.innerHeight - e.clientY - 75));
        setPos({ left: nextLeft, bottom: nextBottom });
      }
    };

    const onPointerDown = (e) => {
      if (!hitTestBot(e.clientX, e.clientY)) return;
      stateRef.current.dragging = true;
      stateRef.current.dragStart = { x: e.clientX, y: e.clientY };
      stateRef.current.lastActivityTime = Date.now();
      setIsDragging(true);
    };

    const onWindowPointerUp = (e) => {
      if (!stateRef.current.dragging) return;
      stateRef.current.dragging = false;
      setIsDragging(false);

      const moved = Math.hypot(
        e.clientX - (stateRef.current.dragStart?.x || e.clientX),
        e.clientY - (stateRef.current.dragStart?.y || e.clientY)
      );

      if (moved > 8) {
        // Released after drag -> fall & bounce back to floor (above footer)
        setPos((prev) => ({ left: prev.left, bottom: getFloorBottom() }));
        triggerState(PET_STATES.FALLING, "Whoa!");
      }
    };

    const onClick = (e) => {
      if (!hitTestBot(e.clientX, e.clientY)) return;
      const now = Date.now();
      const s = stateRef.current;

      if (now - s.lastClickTime < 900) {
        s.clickCount += 1;
      } else {
        s.clickCount = 1;
      }
      s.lastClickTime = now;

      if (s.clickCount >= 4) {
        triggerState(PET_STATES.ANGRY);
      } else {
        triggerState(PET_STATES.SURPRISED);
      }
    };

    const onDoubleClick = (e) => {
      if (!hitTestBot(e.clientX, e.clientY)) return;
      triggerState(PET_STATES.DANCING);
    };

    const getSectionContext = () => {
      const main = document.querySelector("main");
      if (!main) return { left: 16, text: null };

      const midY = window.innerHeight * 0.45;
      const workflowSection = main.querySelector("section:nth-of-type(1)");
      if (workflowSection) {
        const wRect = workflowSection.getBoundingClientRect();
        if (wRect.top < midY && wRect.bottom > midY) {
          // Move to the left beneath the sticky image in AgencyWorkflowSteps
          const targetLeft = window.innerWidth >= 1024 ? Math.round(window.innerWidth * 0.48) : 16;
          return {
            left: targetLeft,
            text: "3-step AI workflow: Source, Score & Deliver!",
          };
        }
      }

      const sections = [
        { el: main.children[0], text: "Welcome to G A Hiresync! 🚀" },
        { el: main.children[1], text: "Trusted by leading hiring teams" },
        { el: main.children[2], text: "3-step AI workflow: Source, Score & Deliver!" },
        { el: main.children[3], text: "Explore our core AI modules" },
        { el: main.children[4], text: "Real results from hiring leaders" },
        { el: main.children[5], text: "Seamless ecosystem integrations" },
        { el: main.children[6], text: "Ready to automate your hiring?" },
      ];

      for (const item of sections) {
        if (!item.el) continue;
        const r = item.el.getBoundingClientRect();
        if (r.top < midY && r.bottom > midY) {
          return { left: 16, text: item.text };
        }
      }

      return { left: 16, text: null };
    };

    let scrollCooldown = 0;
    const onScroll = () => {
      if (!stateRef.current.dragging) {
        const floor = getFloorBottom();
        const { left: sectionLeft, text: sectionText } = getSectionContext();
        setPos((prev) =>
          prev.bottom !== floor || prev.left !== sectionLeft
            ? { left: sectionLeft, bottom: floor }
            : prev
        );
        if (sectionText && stateRef.current.lastSectionText !== sectionText) {
          stateRef.current.lastSectionText = sectionText;
          showBubble(sectionText, 3200);
        }
      }

      const now = Date.now();
      if (now - scrollCooldown < 5500 || stateRef.current.dragging) return;
      scrollCooldown = now;
      if (Math.random() < 0.45 && stateRef.current.petState === PET_STATES.IDLE) {
        triggerState(PET_STATES.CURIOUS);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 150;
      const h = container.clientHeight || 150;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      setPos((prev) => ({
        left: prev.left !== null ? Math.min(prev.left, window.innerWidth - 160) : Math.max(16, window.innerWidth - 180),
        bottom: prev.bottom,
      }));
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("click", onClick);
    domEl.addEventListener("dblclick", onDoubleClick);
    window.addEventListener("mousemove", onWindowMouseMove, { passive: true });
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // Random Behaviour & Idle-to-Sleep Loop
    const behaviorInterval = window.setInterval(() => {
      const s = stateRef.current;
      if (document.hidden || s.dragging || s.reducedMotion) return;

      const idleMs = Date.now() - s.lastActivityTime;
      if (idleMs > 18000 && s.petState !== PET_STATES.SLEEPING) {
        triggerState(PET_STATES.SLEEPING);
        return;
      }

      if (s.petState === PET_STATES.IDLE && Math.random() < 0.65) {
        // Subtle small patrol within bottom-left corner so it never covers center text or right chatbot
        if (Math.random() < 0.35) {
          const nextLeft = 16 + Math.random() * 80;
          setPos({ left: nextLeft, bottom: getFloorBottom() });
        }
        triggerState(pickWeightedRandomState());
      }
    }, 5200);

    // Render Loop (pauses when tab is inactive)
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      stateRef.current.mixer?.update(delta);
      stateRef.current.controller?.updateFrame(elapsed, stateRef.current.hovered, stateRef.current.dragging);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearInterval(behaviorInterval);
      window.clearTimeout(stateRef.current.bubbleTimer);

      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("click", onClick);
      domEl.removeEventListener("dblclick", onDoubleClick);
      window.removeEventListener("mousemove", onWindowMouseMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      stateRef.current.controller?.dispose();
      stateRef.current.mixer?.stopAllAction();

      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div className="desktop-pet-layer" aria-hidden="true">
      <div
        className="desktop-pet-anchor"
        style={{
          left: pos.left !== null ? `${pos.left}px` : undefined,
          right: pos.left === null ? "20px" : undefined,
          bottom: `${pos.bottom}px`,
          transition: isDragging ? "none" : "left 2.4s ease-in-out",
        }}
        onMouseEnter={() => {
          stateRef.current.hovered = true;
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false;
        }}
      >
        {bubble && <div className="desktop-pet-bubble">{bubble}</div>}
        <div
          ref={canvasWrapRef}
          className={`desktop-pet-canvas-wrap ${isDragging ? "is-dragging" : ""}`}
        />
      </div>
    </div>
  );
};
