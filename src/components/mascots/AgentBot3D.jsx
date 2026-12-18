import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function BotModel({ color = "#002266", interactive = true }) {
  const { scene } = useGLTF("/mascots/mini_bot.glb");
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const accent = new THREE.Color(color);
    clone.traverse((child) => {
      if (child.isMesh && child.material) {
        const mat = child.material.clone();
        if (mat.emissive && mat.emissive.getHex() !== 0x000000) {
          mat.emissive = accent;
          mat.emissiveIntensity = 1.4;
        } else if (mat.color) {
          mat.color.lerp(accent, 0.22);
        }
        child.material = mat;
      }
    });
    return clone;
  }, [scene, color]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.6) * 0.25 + (hovered ? 0.25 : 0);
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.45}>
      <group
        ref={groupRef}
        onPointerOver={() => interactive && setHovered(true)}
        onPointerOut={() => interactive && setHovered(false)}
        scale={hovered ? 1.06 : 1}
      >
        <primitive object={clonedScene} scale={1.35} position={[0, -0.55, 0]} />
      </group>
    </Float>
  );
}

export const AgentBot3D = ({ color = "#002266", heightClass = "h-[240px]", interactive = true }) => {
  return (
    <div className={`w-full ${heightClass} relative select-none`}>
      <Canvas camera={{ position: [0, 0.4, 3.2], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} />
        <pointLight position={[-3, 2, 2]} intensity={0.8} color={color} />
        <Suspense fallback={null}>
          <BotModel color={color} interactive={interactive} />
          <Environment preset="city" />
        </Suspense>
        <ContactShadows position={[0, -1.05, 0]} opacity={0.3} scale={5} blur={2.4} />
        {interactive && <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />}
      </Canvas>
    </div>
  );
};

useGLTF.preload("/mascots/mini_bot.glb");
export default AgentBot3D;
