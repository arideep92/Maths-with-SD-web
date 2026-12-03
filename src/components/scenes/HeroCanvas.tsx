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
  scrollProgressRef: React.MutableRefObject<number>;
}

function ParticleField({
  count,
  reducedMotion,
  color,
  isDark,
}: {
  count: number;
  reducedMotion: boolean;
  color: string;
  isDark: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      const r = 2.4 + ((i * 19) % 100) * 0.038;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      arr[i * 3 + 2] = r * Math.cos(phi) - 0.6;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.028;
    pointsRef.current.rotation.x += delta * 0.008;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.032}
        transparent
        opacity={isDark ? 0.52 : 0.42}
        sizeAttenuation
      />
    </points>
  );
}

function MathematicalCurve({
  reducedMotion,
  color,
  opacity,
  isMobile,
}: {
  reducedMotion: boolean;
  color: string;
  opacity: number;
  isMobile: boolean;
}) {
  const curveRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = isMobile ? 72 : 120;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = Math.sin(t) * 1.48 + Math.cos(2 * t) * 0.22;
      const y = Math.cos(t) * 0.85 + Math.sin(3 * t) * 0.26;
      const z = Math.sin(2 * t) * 0.55;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    return new THREE.TubeGeometry(curve, isMobile ? 72 : 120, 0.0085, 8, true);
  }, [isMobile]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((_, delta) => {
    if (!curveRef.current || reducedMotion) return;
    curveRef.current.rotation.z += delta * 0.09;
    curveRef.current.rotation.y -= delta * 0.06;
  });

  return (
    <mesh ref={curveRef} geometry={geometry} rotation={[0.45, 0.2, 0.15]}>
      <meshStandardMaterial color={color} transparent opacity={opacity} roughness={0.35} />
    </mesh>
  );
}

function MathematicalOrrery({
  reducedMotion,
  isDark,
  isMobile,
  touchOffsetRef,
  scrollProgressRef,
}: {
  reducedMotion: boolean;
  isDark: boolean;
  isMobile: boolean;
  touchOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sphereSatRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollP = scrollProgressRef.current;

    const pointerInfluenceX = (state.pointer.x + touchOffsetRef.current.x) * 0.28 + scrollP * 0.7;
    const pointerInfluenceY = (state.pointer.y + touchOffsetRef.current.y) * 0.2;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointerInfluenceX,
      0.055
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointerInfluenceY,
      0.055
    );

    // Subtle orbital camera drift with depth control
    if (!reducedMotion) {
      const targetCamX = Math.sin(t * 0.25) * 0.14 + state.pointer.x * 0.15;
      const targetCamY = Math.cos(t * 0.2) * 0.1 + state.pointer.y * 0.1;
      const targetCamZ = 5.3 - scrollP * 0.85;
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.04);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.04);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
      state.camera.lookAt(0, 0, 0);
    }

    if (reducedMotion) return;

    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.16;
      icoRef.current.rotation.x += delta * 0.07;
      icoRef.current.position.y = Math.sin(t * 0.7) * 0.05;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.22;
      coreRef.current.rotation.z += delta * 0.11;
    }
    if (innerWireRef.current) {
      innerWireRef.current.rotation.x -= delta * 0.14;
      innerWireRef.current.rotation.y += delta * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = 1.05 + Math.sin(t * 0.38) * 0.15;
      ring1Ref.current.rotation.z += delta * 0.16;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = 0.62 + Math.cos(t * 0.34) * 0.18;
      ring2Ref.current.rotation.z -= delta * 0.2;
    }
    if (sat1Ref.current) {
      sat1Ref.current.position.set(
        Math.cos(t * 0.62) * 1.92,
        Math.sin(t * 0.62) * 0.76,
        Math.sin(t * 0.62) * 0.82
      );
      sat1Ref.current.rotation.y += delta * 0.48;
      sat1Ref.current.rotation.x += delta * 0.22;
    }
    if (sphereSatRef.current) {
      sphereSatRef.current.position.set(
        Math.cos(t * 0.44 + 2.1) * 1.56,
        Math.sin(t * 0.44 + 2.1) * 0.92,
        Math.cos(t * 0.44) * 0.55
      );
    }
    if (!isMobile && sat2Ref.current) {
      sat2Ref.current.position.set(
        Math.cos(t * 0.46 + Math.PI) * 1.78,
        Math.sin(t * 0.46 + Math.PI) * -0.82,
        Math.cos(t * 0.46) * 0.72
      );
      sat2Ref.current.rotation.x += delta * 0.38;
      sat2Ref.current.rotation.z += delta * 0.26;
    }
  });

  const wirePrimary = isDark ? "#F5F5F5" : "#171717";
  const coreColor = isDark ? "#242426" : "#DFDFDA";
  const ringColor1 = isDark ? "#A1A1A1" : "#52525B";
  const ringColor2 = isDark ? "#D4D4D8" : "#27272A";
  const sphereColor = isDark ? "#E5E5E5" : "#3F3F46";

  return (
    <group ref={groupRef} scale={isMobile ? 0.94 : 1.12}>
      {/* Outer Polyhedral Shell */}
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[1.22, 0]} />
        <meshStandardMaterial
          color={wirePrimary}
          wireframe
          transparent
          opacity={isDark ? 0.48 : 0.66}
        />
      </mesh>

      {/* Nested Wireframe Dual Octahedron */}
      <mesh ref={innerWireRef} scale={0.86}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={ringColor1}
          wireframe
          transparent
          opacity={isDark ? 0.32 : 0.42}
        />
      </mesh>

      {/* Brushed Monochrome Dodecahedron Core */}
      <mesh ref={coreRef} scale={0.52}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={coreColor}
          metalness={isDark ? 0.72 : 0.32}
          roughness={isDark ? 0.24 : 0.4}
        />
      </mesh>

      {/* Parametric Harmonic Space Curve */}
      <MathematicalCurve
        reducedMotion={reducedMotion}
        color={ringColor2}
        opacity={isDark ? 0.36 : 0.38}
        isMobile={isMobile}
      />

      {/* Precision Equatorial Torus Rings */}
      <mesh ref={ring1Ref} rotation={[1.05, 0.25, 0]}>
        <torusGeometry args={[1.7, 0.015, 14, isMobile ? 64 : 108]} />
        <meshStandardMaterial color={ringColor1} transparent opacity={0.62} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[0.45, 0.62, 0.2]}>
        <torusGeometry args={[1.42, 0.011, 12, isMobile ? 56 : 96]} />
        <meshStandardMaterial color={ringColor2} transparent opacity={0.44} />
      </mesh>

      {/* Orbiting Platonic & Spherical Satellites */}
      <mesh ref={sat1Ref} position={[1.92, 0.4, 0]} scale={0.21}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={wirePrimary} wireframe transparent opacity={0.7} />
      </mesh>

      <mesh ref={sphereSatRef} position={[-1.4, 0.7, 0.3]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshStandardMaterial
          color={sphereColor}
          metalness={0.5}
          roughness={0.25}
          transparent
          opacity={0.82}
        />
      </mesh>

      {!isMobile && (
        <mesh ref={sat2Ref} position={[-1.78, -0.5, 0]} scale={0.19}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={ringColor1} wireframe transparent opacity={0.68} />
        </mesh>
      )}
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
  scrollProgressRef,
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
      className="touch-canvas-safe h-full w-full"
    >
      <Canvas
        dpr={dpr}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        camera={{ position: [0, 0, 5.3], fov: 42 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={isDark ? 0.78 : 1.28} />
        <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.65 : 1.4} color="#FFFFFF" />
        <directionalLight position={[-4, -3, 3]} intensity={0.72} color="#A1A1A1" />
        <ParticleField
          count={particleCount}
          reducedMotion={reducedMotion}
          color={isDark ? "#A1A1A1" : "#666666"}
          isDark={isDark}
        />
        <MathematicalOrrery
          reducedMotion={reducedMotion}
          isDark={isDark}
          isMobile={isMobile}
          touchOffsetRef={touchOffsetRef}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
}
