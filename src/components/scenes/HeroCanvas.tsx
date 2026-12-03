"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ThemeMode } from "@/hooks/useTheme";
import { WebGLBoundary } from "@/components/ui/WebGLBoundary";

function ContextLossHandler({
  onContextLost,
}: {
  onContextLost: () => void;
}) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost);
    };
  }, [gl, onContextLost]);

  return null;
}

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
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const accentCount = Math.max(6, Math.floor(count * 0.2));
    const mainCount = Math.max(12, count - accentCount);
    const positions = new Float32Array((mainCount + accentCount) * 3);
    const colors = new Float32Array(positions.length);
    const primary = new THREE.Color(primaryColor);
    const accent = new THREE.Color(accentColor);

    for (let i = 0; i < mainCount; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / mainCount));
      const r = 2.45 + ((i * 19) % 100) * 0.04;
      const offset = i * 3;
      positions[offset] = r * Math.sin(phi) * Math.cos(theta);
      positions[offset + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.84;
      positions[offset + 2] = r * Math.cos(phi) - 0.55;
      colors[offset] = primary.r;
      colors[offset + 1] = primary.g;
      colors[offset + 2] = primary.b;
    }

    for (let i = 0; i < accentCount; i++) {
      const theta = ((i * 222.492) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / accentCount));
      const r = 2.15 + ((i * 29) % 100) * 0.032;
      const offset = (mainCount + i) * 3;
      positions[offset] = r * Math.sin(phi) * Math.cos(theta);
      positions[offset + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.9;
      positions[offset + 2] = r * Math.cos(phi) - 0.3;
      colors[offset] = accent.r;
      colors[offset + 1] = accent.g;
      colors[offset + 2] = accent.b;
    }

    return { positions, colors };
  }, [accentColor, count, primaryColor]);

  useFrame((_, delta) => {
    if (!reducedMotion && pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.024;
      pointsRef.current.rotation.x += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.038}
          transparent
          opacity={isDark ? 0.68 : 0.5}
          sizeAttenuation
          depthWrite={false}
        />
    </points>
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
    const steps = isMobile ? 48 : 80;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = Math.sin(t) * 1.54 + Math.cos(2 * t) * 0.22;
      const y = Math.cos(t) * 0.88 + Math.sin(3 * t) * 0.28;
      const z = Math.sin(2 * t) * 0.56;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    return new THREE.TubeGeometry(curve, steps, 0.01, 6, true);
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
  const nodesRef = useRef<THREE.InstancedMesh>(null);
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

  useEffect(() => {
    const nodes = nodesRef.current;
    if (!nodes) return;

    const transform = new THREE.Object3D();
    vertices.forEach((vertex, index) => {
      transform.position.copy(vertex);
      transform.scale.setScalar(isMobile ? 0.032 : 0.036);
      transform.updateMatrix();
      nodes.setMatrixAt(index, transform.matrix);
    });
    nodes.instanceMatrix.needsUpdate = true;
    nodes.computeBoundingSphere();
  }, [isMobile, vertices]);

  useEffect(() => () => rayGeo.dispose(), [rayGeo]);

  return (
    <group>
      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, vertices.length]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={nodeColor}
          transparent
          opacity={isDark ? 0.9 : 0.68}
          depthWrite={false}
        />
      </instancedMesh>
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

    if (reducedMotion) return;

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

    const targetCamX = Math.sin(t * 0.24) * 0.14 + (isMobile ? 0 : state.pointer.x * 0.16);
    const targetCamY = Math.cos(t * 0.2) * 0.1 + (isMobile ? 0 : state.pointer.y * 0.1);
    const targetCamZ = (isMobile ? 5 : 5.7) - scrollP * (isMobile ? 0.35 : 0.4);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.04);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
    state.camera.lookAt(0, 0, 0);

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
    if (outerHaloRef.current) {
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
    if (sat2Ref.current) {
      sat2Ref.current.position.set(
        Math.cos(t * 0.46 + Math.PI) * 1.82,
        Math.sin(t * 0.46 + Math.PI) * -0.82,
        Math.cos(t * 0.46) * 0.72
      );
      sat2Ref.current.rotation.x += delta * 0.38;
      sat2Ref.current.rotation.z += delta * 0.26;
    }
  });

  const wirePrimary = isDark ? "#D4D4D4" : "#171717";
  const highlight = isDark ? "#F5F5F5" : "#404040";
  const silver = isDark ? "#A3A3A3" : "#525252";
  const coreColor = isDark ? "#404040" : "#D4D4D4";
  const coreEmissive = isDark ? "#262626" : "#A3A3A3";
  const ringColor1 = isDark ? "#A3A3A3" : "#404040";
  const ringColor2 = isDark ? "#737373" : "#262626";

  return (
    <group ref={groupRef} scale={isMobile ? 0.94 : 1.04}>
      {/* Outer Polyhedral Wireframe + Glowing Vertex Nodes & Interior Connecting Rays */}
      <group ref={icoGroupRef}>
        <mesh>
          <icosahedronGeometry args={[1.26, 0]} />
          <meshBasicMaterial
            color={wirePrimary}
            wireframe
            transparent
            opacity={isDark ? 0.62 : 0.68}
            depthWrite={false}
          />
        </mesh>
        <VertexNodesAndRays
          radius={1.26}
          nodeColor={highlight}
          rayColor={silver}
          isDark={isDark}
          isMobile={isMobile}
        />
      </group>

      {/* Nested Wireframe Dual Octahedron */}
      <mesh ref={innerWireRef} scale={0.86}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={silver}
          wireframe
          transparent
          opacity={isDark ? 0.46 : 0.44}
          depthWrite={false}
        />
      </mesh>

      {/* Brushed Metallic Dodecahedron Core with Dimensional Reflections */}
      <mesh ref={coreRef} scale={0.52}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={coreEmissive}
          emissiveIntensity={isDark ? 0.16 : 0.08}
          metalness={isDark ? 0.58 : 0.3}
          roughness={isDark ? 0.3 : 0.42}
        />
      </mesh>

      {/* Harmonic Space Curve Ribbon */}
      <MathematicalCurve
        reducedMotion={reducedMotion}
        color={silver}
        emissive={highlight}
        opacity={isDark ? 0.42 : 0.38}
        isMobile={isMobile}
      />

      {/* Primary & Secondary Equatorial Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[1.05, 0.25, 0]}>
        <torusGeometry args={[1.74, 0.017, 8, isMobile ? 42 : 72]} />
        <meshBasicMaterial
          color={ringColor1}
          transparent
          opacity={isDark ? 0.78 : 0.62}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[0.45, 0.62, 0.2]}>
        <torusGeometry args={[1.44, 0.012, 7, isMobile ? 36 : 60]} />
        <meshBasicMaterial
          color={ringColor2}
          transparent
          opacity={isDark ? 0.58 : 0.48}
          depthWrite={false}
        />
      </mesh>

      {/* Outer Inclined Meridian Hoop */}
      <mesh ref={outerHaloRef} rotation={[-0.35, 0.4, 0.15]}>
        <torusGeometry args={[2.06, 0.008, 6, isMobile ? 48 : 72]} />
        <meshBasicMaterial
          color={silver}
          transparent
          opacity={isDark ? 0.28 : 0.2}
          depthWrite={false}
        />
      </mesh>

      {/* Orbiting Satellites */}
      <mesh ref={sat1Ref} position={[1.94, 0.4, 0]} scale={0.21}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={silver}
          wireframe
          transparent
          opacity={0.82}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={sphereSatRef} position={[-1.4, 0.7, 0.3]}>
        <sphereGeometry args={[0.115, 10, 10]} />
        <meshBasicMaterial
          color={isDark ? "#E5E5E5" : "#262626"}
          transparent
          opacity={0.92}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={sat2Ref} position={[-1.82, -0.5, 0]} scale={0.19}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={wirePrimary}
          wireframe
          transparent
          opacity={isMobile ? 0.55 : 0.75}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center text-[#404040] dark:text-[#D4D4D4]"
    >
      <div className="relative aspect-square h-[72%] max-h-[330px]">
        <div className="absolute inset-[8%] rounded-full border border-current/15" />
        <div className="absolute inset-[18%] rounded-full border border-current/40 [transform:rotateX(68deg)_rotateZ(24deg)]" />
        <div className="absolute inset-[18%] rounded-full border border-current/25 [transform:rotateX(68deg)_rotateZ(-38deg)]" />
        <div className="absolute inset-[22%] rounded-[28%] border border-current/55 bg-current/[0.025] shadow-[0_0_55px_rgba(23,23,23,0.06)] dark:shadow-[0_0_55px_rgba(255,255,255,0.08)] [clip-path:polygon(50%_0%,93%_25%,93%_75%,50%_100%,7%_75%,7%_25%)]">
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
            <path d="M50 0 93 25v50l-43 25L7 75V25L50 0Z M7 25l86 50M93 25 7 75M50 0v100M7 25l43 50 43-50M93 75 50 25 7 75" stroke="currentColor" strokeOpacity=".75" strokeWidth=".7" />
            <circle cx="50" cy="0" r="2" fill="currentColor" />
            <circle cx="93" cy="25" r="2" fill="currentColor" fillOpacity=".65" />
            <circle cx="93" cy="75" r="2" fill="currentColor" />
            <circle cx="50" cy="100" r="2" fill="currentColor" fillOpacity=".65" />
            <circle cx="7" cy="75" r="2" fill="currentColor" />
            <circle cx="7" cy="25" r="2" fill="currentColor" fillOpacity=".65" />
          </svg>
        </div>
        <span className="absolute left-[8%] top-[46%] h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_12px_4px_rgba(23,23,23,.12)] dark:shadow-[0_0_12px_4px_rgba(255,255,255,.28)]" />
        <span className="absolute right-[9%] top-[31%] h-1 w-1 rounded-full bg-current/60 shadow-[0_0_10px_3px_rgba(23,23,23,.1)] dark:shadow-[0_0_10px_3px_rgba(255,255,255,.18)]" />
      </div>
    </div>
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
  const [pageVisible, setPageVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [webGlSupported, setWebGlSupported] = useState<boolean | null>(null);
  const isDark = theme === "dark";
  const handleContextLost = useCallback(() => setContextLost(true), []);

  useEffect(() => {
    const updateVisibility = () => {
      setPageVisible(document.visibilityState === "visible");
    };

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    try {
      const probe = document.createElement("canvas");
      setWebGlSupported(
        Boolean(
          probe.getContext("webgl2") ||
            probe.getContext("webgl") ||
            probe.getContext("experimental-webgl")
        )
      );
    } catch {
      setWebGlSupported(false);
    }
  }, []);

  if (webGlSupported === null) {
    return <div aria-hidden="true" className="h-full w-full" />;
  }

  if (webGlSupported === false || contextLost) return <HeroCanvasFallback />;

  return (
    <WebGLBoundary fallback={<HeroCanvasFallback />}>
      <div
        aria-hidden="true"
        className="touch-canvas-safe h-full w-full"
      >
        <Canvas
          dpr={dpr}
          frameloop={pageVisible && !reducedMotion ? "always" : "demand"}
          camera={{ position: [0, 0, isMobile ? 5 : 5.7], fov: isMobile ? 49 : 46 }}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <ContextLossHandler onContextLost={handleContextLost} />
          <ambientLight intensity={isDark ? 0.95 : 1.35} />
          <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.85 : 1.45} color="#FFFFFF" />
          <pointLight
            position={[-3.5, 2.2, 3.2]}
            intensity={isDark ? 2.4 : 0.9}
            color={isDark ? "#A3A3A3" : "#525252"}
            distance={12}
          />
          <directionalLight position={[2, -5, 2]} intensity={isDark ? 0.45 : 0.35} color="#A3A3A3" />

          <ParticleField
            count={particleCount}
            reducedMotion={reducedMotion}
            primaryColor={isDark ? "#A3A3A3" : "#737373"}
            accentColor={isDark ? "#F5F5F5" : "#404040"}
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
    </WebGLBoundary>
  );
}
