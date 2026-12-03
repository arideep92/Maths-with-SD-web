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
  primaryColor,
  accentColor,
  isDark,
}: {
  count: number;
  reducedMotion: boolean;
  primaryColor: string;
  accentColor: string;
  isDark: boolean;
}) {
  const mainRef = useRef<THREE.Points>(null);
  const accentRef = useRef<THREE.Points>(null);

  const { mainPositions, accentPositions } = useMemo(() => {
    const accentCount = Math.max(12, Math.floor(count * 0.25));
    const mainCount = Math.max(24, count - accentCount);
    const mainArr = new Float32Array(mainCount * 3);
    const accentArr = new Float32Array(accentCount * 3);

    for (let i = 0; i < mainCount; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / mainCount));
      const r = 2.45 + ((i * 19) % 100) * 0.04;
      mainArr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      mainArr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.84;
      mainArr[i * 3 + 2] = r * Math.cos(phi) - 0.55;
    }

    for (let i = 0; i < accentCount; i++) {
      const theta = ((i * 222.492) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / accentCount));
      const r = 2.15 + ((i * 29) % 100) * 0.032;
      accentArr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      accentArr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.9;
      accentArr[i * 3 + 2] = r * Math.cos(phi) - 0.3;
    }

    return { mainPositions: mainArr, accentPositions: accentArr };
  }, [count]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (mainRef.current) {
      mainRef.current.rotation.y += delta * 0.028;
      mainRef.current.rotation.x += delta * 0.008;
    }
    if (accentRef.current) {
      accentRef.current.rotation.y -= delta * 0.022;
      accentRef.current.rotation.z += delta * 0.01;
    }
  });

  return (
    <>
      <points ref={mainRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[mainPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={primaryColor}
          size={0.034}
          transparent
          opacity={isDark ? 0.62 : 0.45}
          sizeAttenuation
        />
      </points>
      <points ref={accentRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[accentPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={accentColor}
          size={0.044}
          transparent
          opacity={isDark ? 0.72 : 0.52}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function MathematicalCurve({
  reducedMotion,
  color,
  emissive,
  opacity,
  isMobile,
}: {
  reducedMotion: boolean;
  color: string;
  emissive: string;
  opacity: number;
  isMobile: boolean;
}) {
  const curveRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = isMobile ? 64 : 120;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = Math.sin(t) * 1.54 + Math.cos(2 * t) * 0.22;
      const y = Math.cos(t) * 0.88 + Math.sin(3 * t) * 0.28;
      const z = Math.sin(2 * t) * 0.56;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    return new THREE.TubeGeometry(curve, isMobile ? 64 : 120, 0.01, 8, true);
  }, [isMobile]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((_, delta) => {
    if (!curveRef.current || reducedMotion) return;
    curveRef.current.rotation.z += delta * 0.085;
    curveRef.current.rotation.y -= delta * 0.055;
  });

  return (
    <mesh ref={curveRef} geometry={geometry} rotation={[0.45, 0.2, 0.15]}>
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.45}
        transparent
        opacity={opacity}
        roughness={0.28}
        metalness={0.35}
      />
    </mesh>
  );
}

function VertexNodesAndRays({
  radius,
  nodeColor,
  rayColor,
  isDark,
  isMobile,
}: {
  radius: number;
  nodeColor: string;
  rayColor: string;
  isDark: boolean;
  isMobile: boolean;
}) {
  const { vertices, rayGeo } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(radius, 0);
    const pos = geo.getAttribute("position");
    const unique: THREE.Vector3[] = [];
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i));
      if (!unique.some((u) => u.distanceToSquared(v) < 0.001)) {
        unique.push(v);
      }
    }
    geo.dispose();

    const linePts: THREE.Vector3[] = [];
    for (const v of unique) {
      linePts.push(v.clone().multiplyScalar(0.42), v);
    }
    const rays = new THREE.BufferGeometry().setFromPoints(linePts);
    return { vertices: unique, rayGeo: rays };
  }, [radius]);

  useEffect(() => () => rayGeo.dispose(), [rayGeo]);

  return (
    <group>
      {vertices.map((pos, idx) => (
        <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[isMobile ? 0.032 : 0.036, 10, 10]} />
          <meshStandardMaterial
            color={nodeColor}
            emissive={nodeColor}
            emissiveIntensity={isDark ? 0.95 : 0.35}
            roughness={0.2}
          />
        </mesh>
      ))}
      <lineSegments geometry={rayGeo}>
        <lineBasicMaterial
          color={rayColor}
          transparent
          opacity={isDark ? 0.26 : 0.22}
        />
      </lineSegments>
    </group>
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
  const icoGroupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const outerHaloRef = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sphereSatRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollP = scrollProgressRef.current;

    const pointerInfluenceX =
      (isMobile ? touchOffsetRef.current.x : state.pointer.x + touchOffsetRef.current.x) *
        0.28 +
      scrollP * 0.65;
    const pointerInfluenceY =
      (isMobile ? touchOffsetRef.current.y : state.pointer.y + touchOffsetRef.current.y) *
      0.2;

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

    if (!reducedMotion) {
      const targetCamX = Math.sin(t * 0.24) * 0.14 + (isMobile ? 0 : state.pointer.x * 0.16);
      const targetCamY = Math.cos(t * 0.2) * 0.1 + (isMobile ? 0 : state.pointer.y * 0.1);
      const targetCamZ = 5.25 - scrollP * 0.85;
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.04);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.04);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
      state.camera.lookAt(0, 0, 0);
    }

    if (reducedMotion) return;

    if (icoGroupRef.current) {
      icoGroupRef.current.rotation.y += delta * 0.15;
      icoGroupRef.current.rotation.x += delta * 0.065;
      icoGroupRef.current.position.y = Math.sin(t * 0.7) * 0.055;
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
      ring1Ref.current.rotation.x = 1.05 + Math.sin(t * 0.38) * 0.16;
      ring1Ref.current.rotation.z += delta * 0.17;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = 0.62 + Math.cos(t * 0.34) * 0.18;
      ring2Ref.current.rotation.z -= delta * 0.2;
    }
    if (!isMobile && outerHaloRef.current) {
      outerHaloRef.current.rotation.y += delta * 0.11;
      outerHaloRef.current.rotation.x = -0.35 + Math.sin(t * 0.28) * 0.12;
    }
    if (sat1Ref.current) {
      sat1Ref.current.position.set(
        Math.cos(t * 0.62) * 1.94,
        Math.sin(t * 0.62) * 0.78,
        Math.sin(t * 0.62) * 0.84
      );
      sat1Ref.current.rotation.y += delta * 0.5;
      sat1Ref.current.rotation.x += delta * 0.24;
    }
    if (sphereSatRef.current) {
      sphereSatRef.current.position.set(
        Math.cos(t * 0.44 + 2.1) * 1.58,
        Math.sin(t * 0.44 + 2.1) * 0.92,
        Math.cos(t * 0.44) * 0.58
      );
    }
    if (!isMobile && sat2Ref.current) {
      sat2Ref.current.position.set(
        Math.cos(t * 0.46 + Math.PI) * 1.82,
        Math.sin(t * 0.46 + Math.PI) * -0.82,
        Math.cos(t * 0.46) * 0.72
      );
      sat2Ref.current.rotation.x += delta * 0.38;
      sat2Ref.current.rotation.z += delta * 0.26;
    }
  });

  // High-contrast icy cyan / crisp silver palette in Dark; crisp cobalt-slate in Light
  const wirePrimary = isDark ? "#E2E8F0" : "#0F172A";
  const cyanHighlight = isDark ? "#38BDF8" : "#0284C7";
  const icyBlue = isDark ? "#7DD3FC" : "#0369A1";
  const coreColor = isDark ? "#1E293B" : "#DCE3EC";
  const coreEmissive = isDark ? "#0C4A6E" : "#CBD5E1";
  const ringColor1 = isDark ? "#38BDF8" : "#334155";
  const ringColor2 = isDark ? "#CBD5E1" : "#0F172A";

  return (
    <group ref={groupRef} scale={isMobile ? 0.95 : 1.13}>
      {/* Outer Polyhedral Wireframe + Glowing Vertex Nodes & Interior Connecting Rays */}
      <group ref={icoGroupRef}>
        <mesh>
          <icosahedronGeometry args={[1.26, 0]} />
          <meshStandardMaterial
            color={wirePrimary}
            emissive={isDark ? "#1E3A8A" : "#000000"}
            emissiveIntensity={isDark ? 0.35 : 0}
            wireframe
            transparent
            opacity={isDark ? 0.62 : 0.68}
          />
        </mesh>
        <VertexNodesAndRays
          radius={1.26}
          nodeColor={icyBlue}
          rayColor={cyanHighlight}
          isDark={isDark}
          isMobile={isMobile}
        />
      </group>

      {/* Nested Wireframe Dual Octahedron */}
      <mesh ref={innerWireRef} scale={0.86}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={cyanHighlight}
          emissive={cyanHighlight}
          emissiveIntensity={isDark ? 0.4 : 0.1}
          wireframe
          transparent
          opacity={isDark ? 0.46 : 0.44}
        />
      </mesh>

      {/* Brushed Metallic Dodecahedron Core with Dimensional Reflections */}
      <mesh ref={coreRef} scale={0.52}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={coreEmissive}
          emissiveIntensity={isDark ? 0.45 : 0.15}
          metalness={isDark ? 0.78 : 0.35}
          roughness={isDark ? 0.22 : 0.36}
        />
      </mesh>

      {/* Harmonic Space Curve Ribbon */}
      <MathematicalCurve
        reducedMotion={reducedMotion}
        color={icyBlue}
        emissive={cyanHighlight}
        opacity={isDark ? 0.56 : 0.42}
        isMobile={isMobile}
      />

      {/* Primary & Secondary Equatorial Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[1.05, 0.25, 0]}>
        <torusGeometry args={[1.74, 0.017, 14, isMobile ? 60 : 108]} />
        <meshStandardMaterial
          color={ringColor1}
          emissive={cyanHighlight}
          emissiveIntensity={isDark ? 0.45 : 0.08}
          transparent
          opacity={isDark ? 0.78 : 0.62}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[0.45, 0.62, 0.2]}>
        <torusGeometry args={[1.44, 0.012, 12, isMobile ? 52 : 96]} />
        <meshStandardMaterial
          color={ringColor2}
          transparent
          opacity={isDark ? 0.58 : 0.48}
        />
      </mesh>

      {/* Outer Inclined Meridian Hoop (Desktop Only) */}
      {!isMobile && (
        <mesh ref={outerHaloRef} rotation={[-0.35, 0.4, 0.15]}>
          <torusGeometry args={[2.06, 0.008, 10, 120]} />
          <meshStandardMaterial
            color={icyBlue}
            emissive={cyanHighlight}
            emissiveIntensity={isDark ? 0.3 : 0}
            transparent
            opacity={isDark ? 0.35 : 0.26}
          />
        </mesh>
      )}

      {/* Orbiting Satellites */}
      <mesh ref={sat1Ref} position={[1.94, 0.4, 0]} scale={0.21}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={icyBlue}
          emissive={cyanHighlight}
          emissiveIntensity={isDark ? 0.5 : 0.1}
          wireframe
          transparent
          opacity={0.82}
        />
      </mesh>

      <mesh ref={sphereSatRef} position={[-1.4, 0.7, 0.3]}>
        <sphereGeometry args={[0.115, 18, 18]} />
        <meshStandardMaterial
          color={isDark ? "#BAE6FD" : "#1E293B"}
          emissive={cyanHighlight}
          emissiveIntensity={isDark ? 0.45 : 0.05}
          metalness={0.55}
          roughness={0.22}
          transparent
          opacity={0.92}
        />
      </mesh>

      {!isMobile && (
        <mesh ref={sat2Ref} position={[-1.82, -0.5, 0]} scale={0.19}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={wirePrimary}
            wireframe
            transparent
            opacity={0.75}
          />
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
        camera={{ position: [0, 0, 5.25], fov: 42 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={isDark ? 0.95 : 1.35} />
        <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.85 : 1.45} color="#FFFFFF" />
        <pointLight
          position={[-3.5, 2.2, 3.2]}
          intensity={isDark ? 2.4 : 0.9}
          color={isDark ? "#38BDF8" : "#60A5FA"}
          distance={12}
        />
        <directionalLight position={[2, -5, 2]} intensity={isDark ? 0.95 : 0.65} color="#3B82F6" />

        <ParticleField
          count={particleCount}
          reducedMotion={reducedMotion}
          primaryColor={isDark ? "#CBD5E1" : "#64748B"}
          accentColor={isDark ? "#38BDF8" : "#0284C7"}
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
