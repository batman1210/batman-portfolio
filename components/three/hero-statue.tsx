"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, Float, Environment } from "@react-three/drei";
import * as THREE from "three";

// ── Individual shape meshes ──────────────────────────────────────────────────

function BatmanStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.4; });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={ref} castShadow>
        <torusGeometry args={[1.2, 0.35, 16, 60]} />
        <MeshDistortMaterial color={color} distort={0.15} speed={2} roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color={color} metalness={1} roughness={0.05} />
      </mesh>
    </Float>
  );
}

function IronManStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.5; });
  return (
    <Float speed={2} floatIntensity={0.5}>
      <group ref={ref}>
        {/* Helmet body */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color={color} metalness={1} roughness={0.05} envMapIntensity={2} />
        </mesh>
        {/* Face plate */}
        <mesh position={[0, 0.1, 0.9]} castShadow>
          <boxGeometry args={[1.2, 0.6, 0.1]} />
          <meshStandardMaterial color="#f59e0b" metalness={1} roughness={0.05} emissive="#f59e0b" emissiveIntensity={0.4} />
        </mesh>
        {/* Eye glow */}
        <mesh position={[-0.28, 0.25, 0.95]}>
          <boxGeometry args={[0.22, 0.1, 0.05]} />
          <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={3} />
        </mesh>
        <mesh position={[0.28, 0.25, 0.95]}>
          <boxGeometry args={[0.22, 0.1, 0.05]} />
          <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={3} />
        </mesh>
      </group>
    </Float>
  );
}

function ThorStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((t) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(t.clock.elapsedTime * 0.6) * 0.4;
      ref.current.rotation.z = Math.sin(t.clock.elapsedTime * 0.3) * 0.1;
    }
  });
  return (
    <Float speed={1.8} floatIntensity={0.7}>
      <group ref={ref}>
        {/* Hammer head */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[1.4, 1, 0.8]} />
          <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Handle */}
        <mesh position={[0, -0.7, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 1.6, 12]} />
          <meshStandardMaterial color="#92400e" roughness={0.6} metalness={0.2} />
        </mesh>
        {/* Grip wrap */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.4, 12]} />
          <meshStandardMaterial color="#1c1917" roughness={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

function SpiderManStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.5; });
  return (
    <Float speed={2.5} floatIntensity={0.9} rotationIntensity={0.4}>
      <mesh ref={ref} castShadow>
        <icosahedronGeometry args={[1.1, 1]} />
        <MeshDistortMaterial color={color} distort={0.25} speed={3} metalness={0.4} roughness={0.2} />
      </mesh>
      {/* Web lines */}
      {[0, 60, 120].map((deg) => (
        <mesh key={deg} rotation={[0, 0, (deg * Math.PI) / 180]}>
          <cylinderGeometry args={[0.02, 0.02, 2.8, 4]} />
          <meshStandardMaterial color="#1d3557" />
        </mesh>
      ))}
    </Float>
  );
}

function ThanosStatue({ color }: { color: string }) {
  const stoneColors = ["#f59e0b", "#a855f7", "#10b981", "#3b82f6", "#ef4444", "#f97316"];
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.3; });
  return (
    <Float speed={1} floatIntensity={0.4}>
      <group ref={ref}>
        {/* Gauntlet base */}
        <mesh castShadow>
          <boxGeometry args={[1.6, 2, 0.6]} />
          <meshStandardMaterial color="#c4a35a" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Infinity stones */}
        {stoneColors.map((c, i) => (
          <mesh key={i} position={[i < 3 ? (i - 1) * 0.5 : (i - 4) * 0.5, i < 3 ? 0.6 : 0, 0.35]} castShadow>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.5} metalness={0.2} roughness={0} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function LokiStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.4; });
  return (
    <Float speed={1.5} floatIntensity={0.6}>
      <group ref={ref}>
        {/* Head */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.5} />
        </mesh>
        {/* Left horn */}
        <mesh position={[-0.5, 1.9, 0]} rotation={[0, 0, -0.3]} castShadow>
          <coneGeometry args={[0.12, 1.2, 8]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Right horn */}
        <mesh position={[0.5, 1.9, 0]} rotation={[0, 0, 0.3]} castShadow>
          <coneGeometry args={[0.12, 1.2, 8]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Body */}
        <mesh position={[0, -0.4, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.65, 1.6, 16]} />
          <meshStandardMaterial color="#14532d" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function HawkeyeStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.5; });
  return (
    <Float speed={2} floatIntensity={0.5}>
      <group ref={ref} rotation={[0, 0, Math.PI / 6]}>
        {/* Bow */}
        <mesh castShadow>
          <torusGeometry args={[1.2, 0.07, 8, 40, Math.PI]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Arrow shaft */}
        <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 2.6, 8]} />
          <meshStandardMaterial color="#92400e" roughness={0.5} />
        </mesh>
        {/* Arrowhead */}
        <mesh position={[1.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <coneGeometry args={[0.12, 0.4, 8]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function ScarletWitchStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((t) => {
    if (ref.current) {
      ref.current.rotation.y += 0.005;
      ref.current.rotation.x = Math.sin(t.clock.elapsedTime * 0.8) * 0.2;
    }
  });
  return (
    <Float speed={3} floatIntensity={1} rotationIntensity={0.5}>
      <mesh ref={ref} castShadow>
        <dodecahedronGeometry args={[1.1, 0]} />
        <MeshDistortMaterial color={color} distort={0.4} speed={4} metalness={0.2} roughness={0.1}
          emissive={color} emissiveIntensity={0.3} />
      </mesh>
    </Float>
  );
}

function BlackWidowStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.5; });
  return (
    <Float speed={1.5} floatIntensity={0.5}>
      <group ref={ref}>
        {/* Hourglass body */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.65, 0]} castShadow>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Waist */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
          <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Red widow mark */}
        <mesh position={[0, -0.65, 0.72]} castShadow>
          <torusGeometry args={[0.25, 0.06, 8, 20]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
        </mesh>
      </group>
    </Float>
  );
}

function DrStrangeStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((t) => {
    if (ref.current) ref.current.rotation.y = t.clock.elapsedTime * 0.5;
  });
  return (
    <Float speed={1} floatIntensity={0.4}>
      <group ref={ref}>
        {/* Eye of Agamotto */}
        <mesh castShadow>
          <torusGeometry args={[1, 0.12, 16, 60]} />
          <meshStandardMaterial color={color} metalness={0.95} roughness={0.05} emissive={color} emissiveIntensity={0.3} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.65, 0.07, 16, 60]} />
          <meshStandardMaterial color="#6366f1" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} roughness={0} metalness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

function CaptainAmericaStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.4; });
  return (
    <Float speed={1.5} floatIntensity={0.5}>
      <group ref={ref}>
        {/* Shield */}
        <mesh castShadow>
          <cylinderGeometry args={[1.3, 1.3, 0.12, 64]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.95, 0.95, 0.12, 64]} />
          <meshStandardMaterial color="#ef4444" metalness={0.8} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.12, 64]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.12, 5]} />
          <meshStandardMaterial color={color} metalness={1} roughness={0.05} emissive={color} emissiveIntensity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function AntManStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((t) => {
    if (ref.current) {
      const s = 0.6 + Math.abs(Math.sin(t.clock.elapsedTime * 0.6)) * 0.8;
      ref.current.scale.set(s, s, s);
      ref.current.rotation.y += 0.008;
    }
  });
  return (
    <Float speed={2} floatIntensity={0.6}>
      <group ref={ref}>
        {/* Helmet */}
        <mesh position={[0, 0.6, 0]} castShadow>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.4, 0.75]} castShadow>
          <boxGeometry args={[0.9, 0.35, 0.1]} />
          <meshStandardMaterial color="#1f2937" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* Antennae */}
        <mesh position={[-0.25, 1.5, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[0.25, 1.5, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    </Float>
  );
}

function DrDoomStatue({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.3; });
  return (
    <Float speed={1} floatIntensity={0.3}>
      <group ref={ref}>
        {/* Iron mask */}
        <mesh castShadow>
          <boxGeometry args={[1.3, 1.6, 0.6]} />
          <meshStandardMaterial color="#374151" metalness={0.95} roughness={0.05} />
        </mesh>
        {/* Eye slits */}
        <mesh position={[-0.28, 0.2, 0.32]}>
          <boxGeometry args={[0.3, 0.1, 0.05]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
        </mesh>
        <mesh position={[0.28, 0.2, 0.32]}>
          <boxGeometry args={[0.3, 0.1, 0.05]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
        </mesh>
        {/* Crown/hood top */}
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.7, 0.75, 0.3, 4]} />
          <meshStandardMaterial color="#1f2937" roughness={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

// ── Shape map ────────────────────────────────────────────────────────────────

const SHAPES: Record<string, React.ComponentType<{ color: string }>> = {
  batman: BatmanStatue,
  "iron-man": IronManStatue,
  thor: ThorStatue,
  "spider-man": SpiderManStatue,
  thanos: ThanosStatue,
  loki: LokiStatue,
  hawkeye: HawkeyeStatue,
  "scarlet-witch": ScarletWitchStatue,
  "black-widow": BlackWidowStatue,
  "dr-strange": DrStrangeStatue,
  "captain-america": CaptainAmericaStatue,
  "ant-man": AntManStatue,
  "dr-doom": DrDoomStatue,
};

// ── Public component ─────────────────────────────────────────────────────────

export default function HeroStatue({
  slug,
  accentColor,
}: {
  slug: string;
  accentColor: string;
}) {
  const Shape = SHAPES[slug] ?? BatmanStatue;

  return (
    <div className="relative h-[420px] w-full cursor-grab active:cursor-grabbing">
      {/* Glow behind canvas */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle at 50% 50%, ${accentColor}, transparent 70%)` }}
      />
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
          <pointLight position={[-3, -3, 2]} intensity={0.8} color={accentColor} />
          <pointLight position={[3, 3, -2]} intensity={0.5} color={accentColor} />
          <Shape color={accentColor} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={(3 * Math.PI) / 4}
          />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-white/20">
        Drag to rotate
      </p>
    </div>
  );
}
