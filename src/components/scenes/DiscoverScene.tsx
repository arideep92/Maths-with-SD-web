"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MathFormula } from "@/components/ui/MathFormula";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import type { ThemeMode } from "@/hooks/useTheme";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    step: "01",
    tag: "Geometry",
    title: "Shapes Speak Before Symbols.",
    description:
      "Every congruence theorem in ICSE and every 3D plane in ISC begins with spatial intuition—seeing symmetry before writing an equation.",
    latex: "V - E + F = 2",
  },
  {
    step: "02",
    tag: "Algebra",
    title: "Patterns Turn Into Structure.",
    description:
      "From quadratic roots to algebraic identities, formulas capture transformations you can trace step by step.",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
  },
  {
    step: "03",
    tag: "Calculus",
    title: "Change Captured Instantaneously.",
    description:
      "Limits, derivatives, and integrals aren't mechanical shortcuts—they zoom into curves until nonlinear motion becomes clear.",
    latex: "f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}",
  },
  {
    step: "04",
    tag: "Vectors & 3D",
    title: "Direction Meets Magnitude.",
    description:
      "Cross products, planes, and projections unify ISC, CBSE, WBJEE, and JEE geometry into a single coherent picture.",
    latex: "\\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}",
  },
];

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

  useFrame(({ camera }, delta) => {
    const p = progressRef.current;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.2 - p * 1.6, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, Math.sin(p * Math.PI) * 0.35, 0.08);

    if (groupRef.current) {
      groupRef.current.rotation.y =
        p * Math.PI * 1.8 + (reducedMotion ? 0 : performance.now() * 0.00018);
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

  const wireColor = isDark ? "#E5E5EA" : "#2C2C2E";
  const coreColor = isDark ? "#1C1C1E" : "#D1D1D6";
  const ringColor = isDark ? "#8E8E93" : "#6E6E73";

  return (
    <group ref={groupRef}>
      <mesh ref={mesh1Ref}>
        <octahedronGeometry args={[1.22, 0]} />
        <meshStandardMaterial color={wireColor} wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={mesh2Ref}>
        <torusKnotGeometry args={[0.7, 0.18, 96, 16]} />
        <meshStandardMaterial color={coreColor} metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.72, 0.02, 16, 80]} />
        <meshStandardMaterial color={ringColor} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export function DiscoverScene({
  quality,
  theme,
}: {
  quality: AdaptiveQuality;
  theme: ThemeMode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const isDark = theme === "dark";

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        scrub: quality.reducedMotion ? false : 0.6,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const idx = Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length));
          setActiveChapter(idx);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [quality.reducedMotion]);

  return (
    <section
      id="discover"
      ref={sectionRef}
      className="border-t border-black/[0.08] bg-[#FFFFFF] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
            01 &mdash; Discover
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            Watch Concepts Emerge in Space.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
            Scroll as geometric symmetry evolves into algebraic structure, calculus rates, and
            three-dimensional vectors.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Sticky 3D Viewport */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F5F5] dark:border-white/[0.1] dark:bg-[#141414] sm:aspect-square">
              <div className="touch-canvas-safe h-full w-full">
                <Canvas dpr={quality.dpr} camera={{ position: [0, 0, 5.2], fov: 45 }}>
                  <ambientLight intensity={isDark ? 0.65 : 1.15} />
                  <directionalLight position={[4, 4, 5]} intensity={1.5} color="#FFFFFF" />
                  <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#8E8E93" />
                  <MorphingCore
                    progressRef={progressRef}
                    reducedMotion={quality.reducedMotion}
                    isDark={isDark}
                  />
                </Canvas>
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-3 rounded-xl border border-black/[0.08] bg-white/85 px-3.5 py-2 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#050505]/85">
                <img
                  src="/assets/posters/golden-spiral-poster.webp"
                  alt="Golden ratio spiral"
                  className="h-8 w-8 rounded-md object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#6E6E73] dark:text-[#98989D]">
                    Chapter {CHAPTERS[activeChapter].step}
                  </p>
                  <p className="font-display text-xs font-semibold">
                    {CHAPTERS[activeChapter].tag}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Concept List */}
          <div className="divide-y divide-black/[0.08] dark:divide-white/[0.1] lg:col-span-6">
            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeChapter;
              return (
                <button
                  key={ch.step}
                  type="button"
                  onClick={() => {
                    setActiveChapter(idx);
                    progressRef.current = (idx + 0.5) / CHAPTERS.length;
                  }}
                  className={`block w-full py-7 text-left transition-opacity first:pt-0 last:pb-0 ${
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
                    <span>
                      {ch.step} &bull; {ch.tag}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive
                          ? "bg-[#111111] dark:bg-[#F5F5F5]"
                          : "bg-black/20 dark:bg-white/20"
                      }`}
                    />
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight">
                    {ch.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] dark:text-[#98989D] sm:text-base">
                    {ch.description}
                  </p>

                  <div className="mt-4 overflow-x-auto text-sm text-[#111111] dark:text-[#F5F5F5]">
                    <MathFormula latex={ch.latex} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
