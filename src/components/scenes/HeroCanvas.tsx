"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ThemeMode } from "@/hooks/useTheme";

interface HeroUniverseProps {
  particleCount: number;
  reducedMotion: boolean;
  dpr: [number, number];
  theme: ThemeMode;
}

function ParticleField({
  count,
  reducedMotion,
  color,
}: {
  count: number;
  reducedMotion: boolean;
  color: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      const r = 3.2 + ((i * 19) % 100) * 0.055;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      arr[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.03;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.035} transparent opacity={0.45} sizeAttenuation />
    </points>
  );
}

function EditorialSolids({
  reducedMotion,
  isDark,
}: {
  reducedMotion: boolean;
  isDark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const octRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetX = state.pointer.x * 0.16;
    const targetY = state.pointer.y * 0.12;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.04);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.04);

    if (reducedMotion) return;

    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.16;
      icoRef.current.rotation.x += delta * 0.08;
      icoRef.current.position.y = Math.sin(t * 0.65) * 0.08;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = 0.72 + Math.sin(t * 0.35) * 0.14;
      torusRef.current.rotation.z += delta * 0.12;
    }
    if (octRef.current) {
      octRef.current.rotation.y -= delta * 0.2;
      octRef.current.position.y = 1.15 + Math.cos(t * 0.85) * 0.1;
    }
  });

  const wirePrimary = isDark ? "#E5E5EA" : "#2C2C2E";
  const coreColor = isDark ? "#141414" : "#E5E5EA";
  const ringColor = isDark ? "#8E8E93" : "#6E6E73";

  return (
    <group ref={groupRef}>
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial color={wirePrimary} wireframe transparent opacity={0.42} />
      </mesh>

      <mesh scale={0.58}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={coreColor} metalness={0.65} roughness={0.32} />
      </mesh>

      <mesh ref={torusRef} rotation={[0.72, 0.2, 0]}>
        <torusGeometry args={[1.88, 0.016, 16, 96]} />
        <meshStandardMaterial color={ringColor} transparent opacity={0.55} />
      </mesh>

      <mesh ref={octRef} position={[1.85, 1.15, -0.7]} scale={0.42}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={wirePrimary} wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function HeroCanvas({ particleCount, reducedMotion, dpr, theme }: HeroUniverseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (contextLost) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="touch-canvas-safe pointer-events-none absolute inset-0 z-10 sm:pointer-events-auto"
    >
      <Canvas
        dpr={dpr}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        camera={{ position: [0, 0, 5.6], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={isDark ? 0.65 : 1.15} />
        <directionalLight position={[4, 5, 5]} intensity={isDark ? 1.5 : 1.2} color="#FFFFFF" />
        <directionalLight position={[-4, -3, 3]} intensity={0.6} color="#A1A1A6" />
        <ParticleField
          count={particleCount}
          reducedMotion={reducedMotion}
          color={isDark ? "#A1A1A6" : "#6E6E73"}
        />
        <EditorialSolids reducedMotion={reducedMotion} isDark={isDark} />
      </Canvas>
    </div>
  );
}
