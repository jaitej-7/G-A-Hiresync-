import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { aiAgentsPageData } from "../../data/menuData";
import InteractiveCtaButton from "../common/InteractiveCtaButton";

const AGENT_VARIANTS = [
  { name: "Sarathi", color: "#3B82F6", seed: 0.4 },
  { name: "Yogya", color: "#6366F1", seed: 1.7 },
  { name: "Nipuna", color: "#0EA5E9", seed: 2.9 },
  { name: "Vivarna", color: "#10B981", seed: 4.1 },
  { name: "Anvesha", color: "#8B5CF6", seed: 5.3 },
  { name: "Drishti", color: "#14B8A6", seed: 6.5 },
  { name: "Pratibha", color: "#F59E0B", seed: 7.7 },
  { name: "Samiksha", color: "#F43F5E", seed: 8.9 },
  { name: "Prashna", color: "#06B6D4", seed: 10.1 },
  { name: "Yuktha", color: "#EC4899", seed: 11.3 },
  { name: "Mithwa AI", color: "#2563EB", seed: 12.5 }
];

const SCATTERED_POSITIONS = [
  [-6.4, -0.65, 0.4],
  [-5.1, -0.45, -1.0],
  [-3.5, -0.65, 0.6],
  [-2.3, -0.45, -0.8],
  [-1.1, -0.65, 0.5],
  [0.0, -0.45, -0.9],
  [1.1, -0.65, 0.6],
  [2.3, -0.45, -0.8],
  [3.5, -0.65, 0.5],
  [5.1, -0.45, -1.0],
  [6.4, -0.65, 0.4]
];

function getFormationPosition(index) {
  const [x, y, z] = SCATTERED_POSITIONS[index % SCATTERED_POSITIONS.length];
  return new THREE.Vector3(x, y, z);
}

function BotVariant({ index, name, color, seed, agent, onNavigate }) {
  const { scene, animations } = useGLTF("/mascots/mini_bot.glb");
  const ref = useRef();
  const botRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [boost, setBoost] = useState(0);
  const posRef = useRef(getFormationPosition(index));

  const cloned = useMemo(() => {
    const c = scene.clone(true);
    const accent = new THREE.Color(color);
    c.traverse((child) => {
      if (child.isMesh && child.material) {
        const mat = child.material.clone();
        const sg = mat.userData?.gltfExtensions?.KHR_materials_pbrSpecularGlossiness;
        if (sg?.diffuseFactor) {
          const [r, g, b] = sg.diffuseFactor;
          // If it's the cyan/colored body shell, tint it with the agent's unique color; keep black & white parts intact
          if (g > 0.45 && b > 0.45 && r < 0.4) {
            mat.color.copy(accent);
          } else {
            mat.color.setRGB(r, g, b);
          }
        }
        child.material = mat;
      }
    });
    return c;
  }, [scene, color]);

  const { actions } = useAnimations(animations, botRef);

  useEffect(() => {
    const actionList = Object.values(actions || {});
    if (actionList.length > 0) {
      const action = actionList[index % actionList.length];
      if (action) {
        action.reset().fadeIn(0.3).play();
        action.time = seed % 2;
      }
    }
  }, [actions, index, seed]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    if (boost > 0) setBoost((b) => Math.max(0, b - delta * 2.5));
    const t = state.clock.getElapsedTime();
    const p = posRef.current;
    ref.current.position.set(p.x, p.y + boost * 0.35, p.z);
    const targetRotY = hovered ? 0 : Math.sin(t * 0.9 + seed) * 0.35;
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetRotY + boost * Math.PI * 2, 0.12);
    const targetScale = hovered ? 1.18 : 1;
    ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
  });

  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onNavigate(`/ai-agents#feature-${index}`);
      }}
      scale={hovered ? 1.15 : 1}
    >
      <primitive ref={botRef} object={cloned} scale={0.52} />
      {hovered && (
        <Html position={[0, 1.25, 0]} center zIndexRange={[50, 0]} wrapperClass="pointer-events-none">
          <div className="px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg shadow-md whitespace-nowrap pointer-events-none">
            {name}
          </div>
        </Html>
      )}
    </group>
  );
}

function ResponsiveCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    // Keep all 11 bots (~13 units wide) cleanly framed at any viewport width
    const targetZ = Math.max(8.6, 15.5 / Math.max(aspect, 0.75));
    camera.position.set(0, 1.5, targetZ);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

export const AiAgentsSection = () => {
  const positionsRef = useRef([]);
  const navigate = useNavigate();
  return (
    <section className="pt-16 sm:pt-24 pb-0 bg-[#FAFAF9] border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-[32px] font-semibold text-slate-900 tracking-tight leading-[1.2] mb-3">
          Meet Our Agents
        </h2>
        <p
          style={{ marginLeft: "auto", marginRight: "auto" }}
          className="text-base text-slate-600 max-w-2xl text-center font-normal leading-relaxed mb-6"
        >
          Eleven specialized copilots working together across every stage of your recruitment pipeline.
        </p>
        <div className="mb-10 flex justify-center">
          <InteractiveCtaButton to="/ai-agents" size="md" ariaLabel="Know more about AI agents">
            Know More
          </InteractiveCtaButton>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[360px] overflow-hidden">
          <Canvas camera={{ position: [0, 1.5, 9.8], fov: 45 }} dpr={[1, 2]}>
          <ResponsiveCamera />
            <ambientLight intensity={0.9} />
            <directionalLight position={[5, 8, 5]} intensity={1.2} />
            <Suspense fallback={null}>
              {AGENT_VARIANTS.map((agent, idx) => (
                <BotVariant
                  key={agent.name}
                  index={idx}
                  positionsRef={positionsRef}
                  agent={aiAgentsPageData.capabilities[idx]}
                  onNavigate={navigate}
                  {...agent}
                />
              ))}
              <Environment preset="city" />
            </Suspense>
            <ContactShadows position={[0, -0.75, 0]} opacity={0.25} scale={14} blur={2.4} />
            <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
          </Canvas>
        </div>
    </section>
  );
};

useGLTF.preload("/mascots/mini_bot.glb");
export default AiAgentsSection;
