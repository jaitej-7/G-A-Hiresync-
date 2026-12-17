import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

const ACTIONS = ["idle", "wave", "think", "celebrate", "walk"];

const ACTION_LABELS = {
  idle: "Sarathi • Ready to draft JD",
  wave: "Hi! Need a JD in 3 mins?",
  think: "Parsing role & skills...",
  celebrate: "JD 100% structured!",
  walk: "Syncing with G A Hiresync...",
};

function SarathiCharacter({ action, hovered, onClick }) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();

  const blinkTimer = useRef(0);
  const isBlinking = useRef(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Periodic blinking
    blinkTimer.current += delta;
    if (!isBlinking.current && blinkTimer.current > 3.0) {
      isBlinking.current = true;
      blinkTimer.current = 0;
    } else if (isBlinking.current && blinkTimer.current > 0.13) {
      isBlinking.current = false;
      blinkTimer.current = 0;
    }

    const eyeScaleY = isBlinking.current ? 0.12 : 1.25;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScaleY, 0.45);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScaleY, 0.45);
    }

    if (!rootRef.current || !headRef.current || !leftArmRef.current || !rightArmRef.current) return;

    const targetRotY = hovered ? state.pointer.x * 0.45 : Math.sin(t * 0.8) * 0.12;
    const targetRotX = hovered ? -state.pointer.y * 0.2 : 0;

    if (action === "idle") {
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, 0, 0.08);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, Math.sin(t * 2.2) * 0.05, 0.1);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.08);

      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 1.5) * 0.05, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotX, 0.08);

      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.55 + Math.sin(t * 2.2) * 0.06, 0.1);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.1);
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.55 - Math.sin(t * 2.2) * 0.06, 0.1);
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.1);

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.1);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.1);
      }
    } else if (action === "wave") {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, Math.sin(t * 4) * 0.05, 0.12);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0.15, 0.1);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -0.1, 0.1);

      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        2.1 + Math.sin(t * 10) * 0.35,
        0.2
      );
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.55, 0.1);
    } else if (action === "think") {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, Math.sin(t * 2) * 0.04, 0.1);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.22, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.15, 0.1);

      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.9, 0.12);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.8, 0.12);
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.55, 0.1);
    } else if (action === "celebrate") {
      rootRef.current.position.y = Math.abs(Math.sin(t * 6.5)) * 0.26;
      rootRef.current.rotation.y += delta * 3.2;
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, 0.1);

      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 2.2 + Math.sin(t * 12) * 0.2, 0.2);
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -2.2 - Math.sin(t * 12) * 0.2, 0.2);
    } else if (action === "walk") {
      rootRef.current.position.x = Math.sin(t * 1.8) * 0.35;
      rootRef.current.position.y = Math.abs(Math.sin(t * 7)) * 0.07;
      rootRef.current.rotation.y = Math.cos(t * 1.8) > 0 ? 0.35 : -0.35;

      leftArmRef.current.rotation.x = Math.sin(t * 7) * 0.55;
      rightArmRef.current.rotation.x = -Math.sin(t * 7) * 0.55;
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.5, 0.1);
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.5, 0.1);

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = -Math.sin(t * 7) * 0.5;
        rightLegRef.current.rotation.x = Math.sin(t * 7) * 0.5;
      }
    }
  });

  return (
    <group ref={rootRef} onClick={onClick}>
      {/* Head + Hood */}
      <group ref={headRef} position={[0, 0.44, 0]}>
        {/* Outer Orange Hood (Vinyl-toy PBR finish) */}
        <mesh scale={[1.05, 0.96, 0.95]} castShadow receiveShadow>
          <sphereGeometry args={[0.52, 48, 48]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Left Cat Ear (smooth rounded) */}
        <mesh position={[-0.3, 0.4, 0.0]} rotation={[0, 0, 0.48]} scale={[0.9, 1.35, 0.75]} castShadow>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>
        {/* Right Cat Ear (smooth rounded) */}
        <mesh position={[0.3, 0.4, 0.0]} rotation={[0, 0, -0.48]} scale={[0.9, 1.35, 0.75]} castShadow>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Cream-White Face */}
        <mesh position={[0, -0.02, 0.16]} scale={[0.94, 0.85, 0.78]} receiveShadow>
          <sphereGeometry args={[0.47, 48, 48]} />
          <meshPhysicalMaterial
            color="#fffdf7"
            roughness={0.22}
            metalness={0.02}
            clearcoat={0.35}
            clearcoatRoughness={0.2}
          />
        </mesh>

        {/* Glossy Dark Oval Eyes */}
        <mesh ref={leftEyeRef} position={[-0.17, 0.03, 0.51]} scale={[0.92, 1.35, 0.6]}>
          <sphereGeometry args={[0.08, 28, 28]} />
          <meshPhysicalMaterial color="#111115" roughness={0.05} metalness={0.1} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.17, 0.03, 0.51]} scale={[0.92, 1.35, 0.6]}>
          <sphereGeometry args={[0.08, 28, 28]} />
          <meshPhysicalMaterial color="#111115" roughness={0.05} metalness={0.1} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
      </group>

      {/* Chubby Rounded Body */}
      <mesh position={[0, -0.24, 0]} scale={[0.95, 1.08, 0.85]} castShadow receiveShadow>
        <sphereGeometry args={[0.34, 40, 40]} />
        <meshPhysicalMaterial
          color="#ff8c1a"
          roughness={0.28}
          metalness={0.04}
          clearcoat={0.45}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.28, -0.08, 0]}>
        <mesh position={[-0.14, -0.1, 0]} rotation={[0, 0, 0.45]} castShadow>
          <capsuleGeometry args={[0.065, 0.24, 16, 24]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.28, -0.08, 0]}>
        <mesh position={[0.14, -0.1, 0]} rotation={[0, 0, -0.45]} castShadow>
          <capsuleGeometry args={[0.065, 0.24, 16, 24]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.13, -0.52, 0]}>
        <mesh position={[0, -0.12, 0.02]} castShadow>
          <capsuleGeometry args={[0.085, 0.16, 16, 24]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.13, -0.52, 0]}>
        <mesh position={[0, -0.12, 0.02]} castShadow>
          <capsuleGeometry args={[0.085, 0.16, 16, 24]} />
          <meshPhysicalMaterial
            color="#ff8c1a"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>
      </group>
    </group>
  );
}

export const SarathiMascot3D = () => {
  const [action, setAction] = useState("wave");
  const [hovered, setHovered] = useState(false);

  // Randomly cycle through actions every few seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAction((prev) => {
        const others = ACTIONS.filter((a) => a !== prev);
        return others[Math.floor(Math.random() * others.length)];
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleTriggerNext = () => {
    setAction((prev) => {
      const idx = ACTIONS.indexOf(prev);
      return ACTIONS[(idx + 1) % ACTIONS.length];
    });
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-center select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Speech / Action Pill */}
      <button
        type="button"
        onClick={handleTriggerNext}
        title="Click to switch Sarathi's action"
        className="mb-1 rounded-full bg-[#000d29]/90 px-3 py-1 text-[11px] font-medium text-amber-200 shadow-lg backdrop-blur-md border border-amber-400/30 transition hover:scale-105 hover:border-amber-400/70 cursor-pointer"
      >
        {ACTION_LABELS[action]}
      </button>

      {/* 3D Canvas */}
      <div className="h-44 w-44 cursor-pointer">
        <Canvas
          shadows
          camera={{ position: [0, 0.1, 3.0], fov: 40 }}
          gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          style={{ background: "transparent" }}
        >
          <Environment preset="city" />
          <ambientLight intensity={0.45} />
          <directionalLight position={[3, 5, 4]} intensity={1.1} castShadow />
          <pointLight position={[-3, 2, 2]} intensity={0.4} color="#ffd8a8" />
          <Float speed={1.5} rotationIntensity={0.06} floatIntensity={0.14}>
            <SarathiCharacter action={action} hovered={hovered} onClick={handleTriggerNext} />
          </Float>
          <ContactShadows position={[0, -0.82, 0]} opacity={0.35} scale={2.4} blur={2.2} far={1.5} />
        </Canvas>
      </div>
    </div>
  );
};
