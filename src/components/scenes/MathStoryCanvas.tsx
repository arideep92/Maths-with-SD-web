"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ThemeMode } from "@/hooks/useTheme";
import { MathGlyph } from "@/components/ui/MathGlyph";
import { WebGLBoundary } from "@/components/ui/WebGLBoundary";

interface MathStoryCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  dpr: [number, number];
  theme: ThemeMode;
  isMobile: boolean;
  activeIndex: number;
}

function CoordinateAxes({ color, isDark }: { color: string; isDark: boolean }) {
  const axesGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(-2.1, 0, 0),
      new THREE.Vector3(2.1, 0, 0),
      new THREE.Vector3(0, -1.65, 0),
      new THREE.Vector3(0, 1.65, 0),
      new THREE.Vector3(0, 0, -1.65),
      new THREE.Vector3(0, 0, 1.65),
    ];
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useEffect(() => () => axesGeo.dispose(), [axesGeo]);

  return (
    <lineSegments geometry={axesGeo}>
      <lineBasicMaterial color={color} transparent opacity={isDark ? 0.28 : 0.32} />
    </lineSegments>
  );
}

function CalculusWaveRibbon({
  color,
  isDark,
  isMobile,
}: {
  color: string;
  isDark: boolean;
  isMobile: boolean;
}) {
  const waveGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = isMobile ? 64 : 110;
    for (let i = 0; i <= steps; i++) {
      const u = (i / steps) * Math.PI * 2 - Math.PI;
      const x = u * 0.56;
      const y = Math.sin(u * 1.5) * 0.72 * Math.cos(u * 0.35);
      const z = Math.cos(u * 1.5) * 0.45;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false);
    return new THREE.TubeGeometry(curve, steps, 0.022, 10, false);
  }, [isMobile]);

  useEffect(() => () => waveGeo.dispose(), [waveGeo]);

  return (
    <mesh geometry={waveGeo}>
      <meshStandardMaterial
        color={color}
        metalness={0.35}
        roughness={0.3}
        transparent
        opacity={isDark ? 0.9 : 0.85}
      />
    </mesh>
  );
}

function StoryUniverse({
  scrollProgressRef,
  reducedMotion,
  isDark,
  isMobile,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isDark: boolean;
  isMobile: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const geometryGroupRef = useRef<THREE.Group>(null);
  const algebraGroupRef = useRef<THREE.Group>(null);
  const calculusGroupRef = useRef<THREE.Group>(null);
  const particleRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 48 : 96;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = i * 0.61803398875 * Math.PI * 2;
      const r = 1.1 + (i % 9) * 0.22;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = ((i % 13) - 6) * 0.24;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.65;
    }
    return arr;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const p = scrollProgressRef.current; // 0..1 across Geometry -> Algebra -> Calculus
    const t = state.clock.elapsedTime;

    // Smooth weight curves centered at 0.0 (Geometry), 0.5 (Algebra), 1.0 (Calculus)
    const wGeo = Math.max(0, 1 - Math.abs(p - 0.0) * 2.3);
    const wAlg = Math.max(0, 1 - Math.abs(p - 0.5) * 2.3);
    const wCal = Math.max(0, 1 - Math.abs(p - 1.0) * 2.3);

    // Subtle camera depth movement paired with scroll
    const camZ = 4.9 - Math.sin(p * Math.PI) * 0.45;
    const camX = (p - 0.5) * 0.4 + state.pointer.x * 0.16;
    const camY = state.pointer.y * 0.12;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, camX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, 0.05);
    state.camera.lookAt(0, 0, 0);

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      p * 1.15 + state.pointer.x * 0.2,
      0.06
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      -state.pointer.y * 0.14,
      0.06
    );

    if (geometryGroupRef.current) {
      const s = 0.45 + wGeo * 0.65;
      geometryGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(geometryGroupRef.current.scale.x, s, 0.08));
      geometryGroupRef.current.visible = s > 0.48;
      if (!reducedMotion) {
        geometryGroupRef.current.rotation.y += delta * 0.22;
        geometryGroupRef.current.rotation.x += delta * 0.09;
      }
    }

    if (algebraGroupRef.current) {
      const s = 0.4 + wAlg * 0.72;
      algebraGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(algebraGroupRef.current.scale.x, s, 0.08));
      algebraGroupRef.current.visible = s > 0.42;
      if (!reducedMotion) {
        algebraGroupRef.current.rotation.z -= delta * 0.24;
        algebraGroupRef.current.rotation.x = 0.55 + Math.sin(t * 0.45) * 0.18;
      }
    }

    if (calculusGroupRef.current) {
      const s = 0.42 + wCal * 0.74;
      calculusGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(calculusGroupRef.current.scale.x, s, 0.08));
      calculusGroupRef.current.visible = s > 0.44;
      if (!reducedMotion) {
        calculusGroupRef.current.rotation.y += delta * 0.2;
      }
    }

    if (particleRef.current && !reducedMotion) {
      particleRef.current.rotation.y -= delta * 0.04;
    }
  });

  const primary = isDark ? "#F5F5F5" : "#171717";
  const muted = isDark ? "#A1A1A1" : "#666666";
  const core = isDark ? "#262626" : "#DFDFDA";

  return (
    <group ref={rootRef}>
      <CoordinateAxes color={muted} isDark={isDark} />

      <points ref={particleRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={muted}
          size={0.032}
          transparent
          opacity={isDark ? 0.55 : 0.45}
          sizeAttenuation
        />
      </points>

      {/* Chapter 1: Geometry — Nested Polyhedra */}
      <group ref={geometryGroupRef}>
        <mesh>
          <dodecahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial color={primary} wireframe transparent opacity={0.7} />
        </mesh>
        <mesh scale={0.62}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={core}
            metalness={isDark ? 0.65 : 0.25}
            roughness={0.32}
          />
        </mesh>
      </group>

      {/* Chapter 2: Algebra — Intersecting Symmetry Planes & Torus Manifold */}
      <group ref={algebraGroupRef}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.28, 0.025, 16, isMobile ? 56 : 96]} />
          <meshStandardMaterial color={primary} transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[1.0, 0.018, 14, isMobile ? 52 : 84]} />
          <meshStandardMaterial color={muted} transparent opacity={0.7} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial color={primary} wireframe transparent opacity={0.78} />
        </mesh>
      </group>

      {/* Chapter 3: Calculus — Continuous Rate-of-Change Knot & Wave */}
      <group ref={calculusGroupRef}>
        <CalculusWaveRibbon color={primary} isDark={isDark} isMobile={isMobile} />
        <mesh scale={0.72}>
          <torusKnotGeometry args={[0.92, 0.04, isMobile ? 80 : 128, 12, 2, 3]} />
          <meshStandardMaterial color={muted} wireframe transparent opacity={0.48} />
        </mesh>
      </group>
    </group>
  );
}

export function MathStoryCanvas({
  scrollProgressRef,
  reducedMotion,
  dpr,
  theme,
  isMobile,
  activeIndex,
}: MathStoryCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallbackVariant =
    activeIndex === 0 ? "polyhedron" : activeIndex === 1 ? "orbit" : "graph";
  const fallback = (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="absolute h-[74%] max-h-72 aspect-square rounded-full border border-[#A1A1A1]/20 dark:border-[#666666]/25" />
      <div className="absolute h-[58%] max-h-56 aspect-square rounded-full border border-[#A1A1A1]/30 [transform:rotateX(66deg)_rotateZ(-24deg)] dark:border-[#666666]/40" />
      <MathGlyph
        variant={fallbackVariant}
        className="relative h-[52%] max-h-52 w-[52%] text-[#525252] dark:text-[#A1A1A1]"
      />
      <span className="absolute left-[24%] top-[35%] h-1.5 w-1.5 rounded-full bg-[#525252] dark:bg-[#D4D4D4]" />
      <span className="absolute right-[25%] bottom-[32%] h-1 w-1 rounded-full bg-[#A1A1A1] dark:bg-[#737373]" />
    </div>
  );

  if (contextLost) return fallback;

  return (
    <WebGLBoundary fallback={fallback}>
      <div ref={containerRef} aria-hidden="true" className="touch-canvas-safe h-full w-full">
        <Canvas
          dpr={dpr}
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          camera={{ position: [0, 0, 4.9], fov: 42 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ambientLight intensity={isDark ? 0.8 : 1.25} />
          <directionalLight position={[4, 6, 5]} intensity={isDark ? 1.6 : 1.35} color="#FFFFFF" />
          <directionalLight position={[-4, -3, 3]} intensity={0.7} color="#A1A1A1" />
          <StoryUniverse
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            isDark={isDark}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
