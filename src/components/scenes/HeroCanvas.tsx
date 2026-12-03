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
  isMobile: boolean;
  touchOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
}

function ParticleField({
  count,
  reducedMotion,
  color,
  opacity,
}: {
  count: number;
  reducedMotion: boolean;
  color: string;
  opacity: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      const r = 3.0 + ((i * 19) % 100) * 0.05;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      arr[i * 3 + 2] = r * Math.cos(phi) - 1.4;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.03;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.036} transparent opacity={opacity} sizeAttenuation />
    </points>
  );
}

function ArmillarySculpture({
  reducedMotion,
  isDark,
  isMobile,
  touchOffsetRef,
}: {
  reducedMotion: boolean;
  isDark: boolean;
  isMobile: boolean;
  touchOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetX = (state.pointer.x + touchOffsetRef.current.x) * 0.2;
    const targetY = (state.pointer.y + touchOffsetRef.current.y) * 0.15;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.05);

    if (reducedMotion) return;

    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.15;
      icoRef.current.rotation.x += delta * 0.07;
      icoRef.current.position.y = Math.sin(t * 0.65) * 0.06;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.22;
      coreRef.current.rotation.z += delta * 0.09;
    }
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.x = 1.05 + Math.sin(t * 0.35) * 0.12;
      ringOuterRef.current.rotation.z += delta * 0.14;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.y = 0.6 + Math.cos(t * 0.3) * 0.15;
      ringInnerRef.current.rotation.z -= delta * 0.18;
    }
    if (sat1Ref.current) {
      sat1Ref.current.position.set(
        Math.cos(t * 0.55) * 2.15,
        Math.sin(t * 0.55) * 0.75,
        Math.sin(t * 0.55) * 0.9
      );
      sat1Ref.current.rotation.y += delta * 0.4;
    }
    if (sat2Ref.current) {
      sat2Ref.current.position.set(
        Math.cos(t * 0.4 + Math.PI) * 1.95,
        Math.sin(t * 0.4 + Math.PI) * -0.85,
        Math.cos(t * 0.4) * 0.7
      );
      sat2Ref.current.rotation.x += delta * 0.35;
    }
  });

  const wirePrimary = isDark ? "#E5E5EA" : "#111111";
  const coreColor = isDark ? "#1C1C1E" : "#27272A";
  const ringOuterColor = isDark ? "#929292" : "#3F3F46";
  const ringInnerColor = isDark ? "#D4D4D8" : "#18181B";

  const scale = isMobile ? 0.68 : 0.84;

  return (
    <group ref={groupRef} scale={scale} position={[0, 0.08, 0]}>
      {/* Outer geodesic wireframe */}
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[1.18, 0]} />
        <meshStandardMaterial
          color={wirePrimary}
          wireframe
          transparent
          opacity={isDark ? 0.38 : 0.52}
        />
      </mesh>

      {/* Inner sculpted metallic core */}
      <mesh ref={coreRef} scale={0.62}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={coreColor}
          metalness={isDark ? 0.72 : 0.55}
          roughness={isDark ? 0.28 : 0.35}
        />
      </mesh>

      {/* Primary armillary ring */}
      <mesh ref={ringOuterRef} rotation={[1.05, 0.25, 0]}>
        <torusGeometry args={[1.68, 0.014, 16, 110]} />
        <meshStandardMaterial
          color={ringOuterColor}
          transparent
          opacity={isDark ? 0.55 : 0.65}
        />
      </mesh>

      {/* Secondary tilted precision ring */}
      <mesh ref={ringInnerRef} rotation={[0.45, 0.6, 0.3]}>
        <torusGeometry args={[1.42, 0.01, 16, 96]} />
        <meshStandardMaterial
          color={ringInnerColor}
          transparent
          opacity={isDark ? 0.35 : 0.45}
        />
      </mesh>

      {/* Orbiting geometric satellites */}
      <mesh ref={sat1Ref} position={[2.15, 0.4, 0]} scale={0.22}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={wirePrimary}
          wireframe
          transparent
          opacity={isDark ? 0.55 : 0.65}
        />
      </mesh>

      <mesh ref={sat2Ref} position={[-1.95, -0.5, 0]} scale={0.2}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={ringOuterColor}
          wireframe
          transparent
          opacity={isDark ? 0.55 : 0.65}
        />
      </mesh>
    </group>
  );
}

export function HeroCanvas({
  particleCount,
  reducedMotion,
  dpr,
  theme,
  isMobile,
  touchOffsetRef,
}: HeroUniverseProps) {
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
        camera={{ position: [0, 0, 5.8], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={isDark ? 0.7 : 1.05} />
        <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.6 : 1.35} color="#FFFFFF" />
        <directionalLight position={[-4, -3, 3]} intensity={0.75} color="#929292" />
        <ParticleField
          count={particleCount}
          reducedMotion={reducedMotion}
          color={isDark ? "#929292" : "#52525B"}
          opacity={isDark ? 0.45 : 0.5}
        />
        <ArmillarySculpture
          reducedMotion={reducedMotion}
          isDark={isDark}
          isMobile={isMobile}
          touchOffsetRef={touchOffsetRef}
        />
      </Canvas>
    </div>
  );
}
