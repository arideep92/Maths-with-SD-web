"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ThemeMode } from "@/hooks/useTheme";

function MorphingCore({
  progressRef,
  reducedMotion,
  isDark,
}: {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isDark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const mesh1Ref = useRef<THREE.Mesh>(null);
  const mesh2Ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const p = progressRef.current;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 5.2 - p * 1.6, 0.08);
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      Math.sin(p * Math.PI) * 0.35,
      0.08
    );

    if (groupRef.current) {
      groupRef.current.rotation.y =
        p * Math.PI * 1.8 + (reducedMotion ? 0 : state.clock.elapsedTime * 0.18);
    }

    if (mesh1Ref.current && mesh2Ref.current && ringRef.current) {
      const morphScale = 1 - Math.abs(p - 0.5) * 0.45;
      mesh1Ref.current.scale.setScalar(1.05 - p * 0.32);
      mesh2Ref.current.scale.setScalar(0.35 + p * 0.78);
      ringRef.current.scale.setScalar(morphScale);
      if (!reducedMotion) {
        mesh2Ref.current.rotation.x += delta * 0.25;
        ringRef.current.rotation.z -= delta * 0.2;
      }
    }
  });

  const wireColor = isDark ? "#E5E5EA" : "#111111";
  const coreColor = isDark ? "#1C1C1E" : "#27272A";
  const ringColor = isDark ? "#929292" : "#3F3F46";

  return (
    <group ref={groupRef}>
      <mesh ref={mesh1Ref}>
        <octahedronGeometry args={[1.22, 0]} />
        <meshStandardMaterial
          color={wireColor}
          wireframe
          transparent
          opacity={isDark ? 0.45 : 0.6}
        />
      </mesh>
      <mesh ref={mesh2Ref}>
        <torusKnotGeometry args={[0.7, 0.18, 96, 16]} />
        <meshStandardMaterial color={coreColor} metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.72, 0.02, 16, 80]} />
        <meshStandardMaterial color={ringColor} transparent opacity={isDark ? 0.55 : 0.65} />
      </mesh>
    </group>
  );
}

export function DiscoverCanvas({
  progressRef,
  reducedMotion,
  dpr,
  theme,
}: {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  dpr: [number, number];
  theme: ThemeMode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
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
    <div ref={containerRef} aria-hidden="true" className="touch-canvas-safe h-full w-full">
      <Canvas
        dpr={dpr}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={isDark ? 0.65 : 1.15} />
        <directionalLight position={[4, 4, 5]} intensity={1.5} color="#FFFFFF" />
        <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#8E8E93" />
        <MorphingCore progressRef={progressRef} reducedMotion={reducedMotion} isDark={isDark} />
      </Canvas>
    </div>
  );
}
