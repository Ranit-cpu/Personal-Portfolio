import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, Float, MeshDistortMaterial, Line, Grid } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#D6303C";
const BLUE = "#4A9EFF";
const BG = "#0A0A0C";

function CoreOrb() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.15;
      mesh.current.rotation.x += delta * 0.05;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.35, 4]} />
        <MeshDistortMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.6}
          distort={0.35}
          speed={1.6}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function WireShell() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y -= delta * 0.06;
      mesh.current.rotation.z += delta * 0.03;
    }
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[2.4, 1]} />
      <meshBasicMaterial color="#F2F2F2" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

function OrbitRing({ radius, tilt, speed }: { radius: number; tilt: number; speed: number }) {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  }, [radius]);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * speed;
  });

  return (
    <group ref={group} rotation={[tilt, 0, 0]}>
      <Line points={points} color={ACCENT} transparent opacity={0.3} lineWidth={1} />
    </group>
  );
}

function Satellite({
  radius,
  tilt,
  speed,
  offset,
  size,
  color,
  shape,
}: {
  radius: number;
  tilt: number;
  speed: number;
  offset: number;
  size: number;
  color: string;
  shape: "octa" | "tetra" | "torus";
}) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime * speed + offset;
    if (group.current) {
      group.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.6) * 0.6, Math.sin(t) * radius);
    }
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.8;
      mesh.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <group rotation={[tilt, 0, 0]}>
      <group ref={group}>
        <mesh ref={mesh}>
          {shape === "octa" && <octahedronGeometry args={[size, 0]} />}
          {shape === "tetra" && <tetrahedronGeometry args={[size, 0]} />}
          {shape === "torus" && <torusGeometry args={[size, size * 0.35, 8, 16]} />}
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.3} metalness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function GroundGrid() {
  return (
    <Grid
      position={[0, -2.4, 0]}
      args={[20, 20]}
      cellSize={0.6}
      cellThickness={0.6}
      cellColor="#2A2A2D"
      sectionSize={3}
      sectionThickness={1.2}
      sectionColor={ACCENT}
      fadeDistance={16}
      fadeStrength={1.5}
      infiniteGrid
    />
  );
}

function CameraRig() {
  const start = useRef<number | null>(null);
  useFrame((state, delta) => {
    if (start.current === null) start.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - start.current;
    const introT = Math.min(elapsed / 1.8, 1);
    const eased = 1 - Math.pow(1 - introT, 3);
    const introZ = THREE.MathUtils.lerp(11, 6.5, eased);

    const targetX = introT < 1 ? 0 : (state.pointer.x * Math.PI) / 20;
    const targetY = introT < 1 ? 0 : (state.pointer.y * Math.PI) / 20;

    state.camera.position.z = introT < 1 ? introZ : THREE.MathUtils.lerp(state.camera.position.z, 6.5, delta * 2);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.03);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.03);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 11], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <fog attach="fog" args={[BG, 5, 15]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 3, 4]} intensity={40} color={ACCENT} />
        <pointLight position={[-4, -2, -3]} intensity={15} color={BLUE} />

        <CoreOrb />
        <WireShell />
        <OrbitRing radius={3.1} tilt={0.6} speed={0.12} />
        <OrbitRing radius={3.6} tilt={-0.35} speed={-0.08} />

        <Satellite radius={4.1} tilt={0.4} speed={0.5} offset={0} size={0.16} color={ACCENT} shape="octa" />
        <Satellite radius={3.4} tilt={-0.6} speed={-0.7} offset={2} size={0.13} color={BLUE} shape="tetra" />
        <Satellite radius={4.6} tilt={0.15} speed={0.35} offset={4} size={0.15} color="#F2F2F2" shape="torus" />

        <GroundGrid />

        <Sparkles count={140} scale={[10, 7, 7]} size={2} speed={0.25} color="#ffffff" opacity={0.6} />

        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
