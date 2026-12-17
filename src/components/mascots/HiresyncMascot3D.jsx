import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, useAnimations, useGLTF } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";

const GREETINGS = [
  "Hi! Need help hiring?",
  "I'm your G A Hiresync AI buddy",
  "Draft JDs in 3 mins ✨",
  "Click me to chat!",
];

function MiniBotModel({ mode, facingDir, hovered, onClick }) {
  const groupRef = useRef();
  const { scene, animations } = useGLTF("/mascots/mini_bot.glb");

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    let meshIdx = 0;
    clone.traverse((child) => {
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
        mat.envMapIntensity = 0.7;
      } else if (meshIdx % 2 === 0) {
        // Matte G A Hiresync Navy
        mat.color = new THREE.Color("#002266");
        mat.roughness = 0.68;
        mat.metalness = 0.05;
        mat.envMapIntensity = 0.7;
      } else {
        // Matte Soft White
        mat.color = new THREE.Color("#f1f5f9");
        mat.roughness = 0.65;
        mat.metalness = 0.04;
        mat.envMapIntensity = 0.7;
      }

      child.material = mat;
      child.castShadow = true;
      child.receiveShadow = true;
      meshIdx += 1;
    });
    return clone;
  }, [scene]);

  const { actions, names } = useAnimations(animations, groupRef);

  const { scale, yOffset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSize = 1.45;
    const s = targetSize / maxDim;
    return { scale: s, yOffset: -center.y * s };
  }, [clonedScene]);

  // Crossfade embedded GLB animations based on current mode
  useEffect(() => {
    if (!names || names.length === 0) return;
    const match =
      names.find((n) => n.toLowerCase().includes(mode)) ||
      names[0];
    const clip = actions[match];
    if (clip) {
      clip.reset().fadeIn(0.35).play();
    }
    return () => {
      if (clip) clip.fadeOut(0.25);
    };
  }, [actions, names, mode]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (mode === "walk") {
      // Smoothly turn toward walking direction + natural stride bob & slight forward lean
      const targetYaw = facingDir >= 0 ? 0.65 : -0.65;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetYaw, 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.08, 0.1);
      groupRef.current.position.y = yOffset + Math.abs(Math.sin(t * 7.5)) * 0.065;
      groupRef.current.rotation.z = Math.sin(t * 7.5) * 0.045;
    } else if (mode === "wave") {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, hovered ? state.pointer.x * 0.4 : 0, 0.12);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -0.05, 0.1);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, yOffset + Math.sin(t * 3.5) * 0.04, 0.12);
      groupRef.current.rotation.z = Math.sin(t * 5) * 0.05;
    } else if (mode === "celebrate") {
      groupRef.current.position.y = yOffset + Math.abs(Math.sin(t * 6)) * 0.22;
      groupRef.current.rotation.y += delta * 4;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
    } else {
      const targetRotY = hovered ? state.pointer.x * 0.65 : Math.sin(t * 0.8) * 0.18;
      const targetRotX = hovered ? -state.pointer.y * 0.25 : 0;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, yOffset + Math.sin(t * 2.0) * 0.04, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.08);
    }
  });

  return (
    <group ref={groupRef} scale={scale} position={[0, yOffset, 0]} onClick={onClick}>
      <primitive object={clonedScene} />
    </group>
  );
}

export const HiresyncMascot3D = () => {
  const navigate = useNavigate();
  const [pos, setPos] = useState({ x: 84, y: 6 });
  const targetRef = useRef({ x: 84, y: 6 });
  const posRef = useRef({ x: 84, y: 6 });
  const [facingDir, setFacingDir] = useState(-1);
  const [mode, setMode] = useState("wave");
  const [greeting, setGreeting] = useState(GREETINGS[0]);
  const [hovered, setHovered] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Smooth requestAnimationFrame movement toward target waypoint
  useEffect(() => {
    let rafId;
    const step = () => {
      if (!hovered && !chatOpen) {
        const dx = targetRef.current.x - posRef.current.x;
        const dy = targetRef.current.y - posRef.current.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.35) {
          const speed = Math.min(0.14, dist * 0.03);
          posRef.current = {
            x: posRef.current.x + (dx / dist) * speed,
            y: posRef.current.y + (dy / dist) * speed,
          };
          setPos({ ...posRef.current });
        } else if (mode === "walk") {
          setMode("wave");
          setGreeting(GREETINGS[Math.floor(Math.random() * GREETINGS.length)]);
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hovered, chatOpen, mode]);

  // Periodically pick a new waypoint to walk to
  useEffect(() => {
    const timer = setInterval(() => {
      if (hovered || chatOpen) return;
      if (Math.random() < 0.65) {
        const nextX = 10 + Math.random() * 78;
        const nextY = 3 + Math.random() * 12;
        setFacingDir(nextX >= posRef.current.x ? 1 : -1);
        targetRef.current = { x: nextX, y: nextY };
        setMode("walk");
      } else {
        setMode("idle");
      }
    }, 5200);
    return () => clearInterval(timer);
  }, [hovered, chatOpen]);

  const handleBotClick = () => {
    setChatOpen((prev) => !prev);
    setMode("celebrate");
    setTimeout(() => setMode("wave"), 1400);
  };

  return (
    <div
      className="fixed z-40 pointer-events-none"
      style={{
        left: `${pos.x}%`,
        bottom: `${pos.y}%`,
        transform: "translateX(-50%)",
      }}
    >
      <div
        className="pointer-events-auto flex flex-col items-center select-none"
        onMouseEnter={() => {
          setHovered(true);
          if (!chatOpen) setMode("wave");
        }}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Interactive Mini-Chat Card when clicked */}
        {chatOpen ? (
          <div className="mb-2 w-56 rounded-2xl bg-[#000d29]/95 p-3 text-left text-white shadow-2xl backdrop-blur-md border border-sky-400/30">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-sky-300">G A Hiresync AI</span>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[12px] text-slate-200 mb-2.5 leading-snug">
              Hi! 👋 I can help you explore our AI agents or book a quick demo.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  navigate("/features/jobs");
                }}
                className="rounded-lg bg-sky-500/20 px-2.5 py-1 text-[11px] font-medium text-sky-200 hover:bg-sky-500/35 transition cursor-pointer"
              >
                Explore Agents
              </button>
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  navigate("/contact-us");
                }}
                className="rounded-lg bg-[#002266] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-blue-800 transition cursor-pointer"
              >
                Book Demo
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleBotClick}
            className="mb-1 max-w-[200px] truncate rounded-full bg-[#000d29]/90 px-3 py-1 text-[11px] font-medium text-sky-200 shadow-lg backdrop-blur-md border border-sky-400/30 transition hover:scale-105 hover:border-sky-400/70 cursor-pointer"
          >
            {hovered ? "Hi! 👋 Click to chat" : greeting}
          </button>
        )}

        {/* 3D Canvas */}
        <div className="h-40 w-40 sm:h-44 sm:w-44 cursor-pointer">
          <Canvas
            shadows
            camera={{ position: [0, 0.2, 3.2], fov: 40 }}
            gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
            style={{ background: "transparent" }}
          >
            <Environment preset="city" />
            <ambientLight intensity={0.6} />
            <directionalLight position={[3, 5, 4]} intensity={1.2} castShadow />
            <Suspense fallback={null}>
              <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.12}>
                <MiniBotModel mode={mode} facingDir={facingDir} hovered={hovered} onClick={handleBotClick} />
              </Float>
            </Suspense>
            <ContactShadows position={[0, -0.85, 0]} opacity={0.35} scale={2.5} blur={2.2} far={1.5} />
          </Canvas>
        </div>
      </div>
    </div>
  );
};

useGLTF.preload("/mascots/mini_bot.glb");
