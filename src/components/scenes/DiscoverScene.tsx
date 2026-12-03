"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { MathFormula } from "@/components/ui/MathFormula";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import type { ThemeMode } from "@/hooks/useTheme";

const DiscoverCanvas = dynamic(
  () => import("@/components/scenes/DiscoverCanvas").then((m) => m.DiscoverCanvas),
  { ssr: false }
);

const CHAPTERS = [
  {
    step: "01",
    tag: "Geometry",
    title: "See the Shape Before the Formula",
    description:
      "Triangle congruence in ICSE and 3D planes in ISC make immediate sense once you picture the angles and symmetry in front of you.",
    latex: "V - E + F = 2",
  },
  {
    step: "02",
    tag: "Algebra",
    title: "Spot the Pattern Inside Equations",
    description:
      "Quadratic roots, progressions, and matrices follow clear structural rules that stay predictable when you know how each term behaves.",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
  },
  {
    step: "03",
    tag: "Calculus",
    title: "Measure How Things Change",
    description:
      "Limits and derivatives zoom closely into a curve until its slope looks like a straight line, turning rates of change into simple geometry.",
    latex: "f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}",
  },
  {
    step: "04",
    tag: "Vectors & 3D",
    title: "Combine Direction and Distance",
    description:
      "Dot products, cross products, and line equations tie coordinate geometry and spatial reasoning together for Class 12 boards and entrance tests.",
    latex: "\\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}",
  },
];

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
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);

    let cleanupGsap: (() => void) | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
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
      cleanupGsap = () => ctx.revert();
    })();

    return () => {
      io.disconnect();
      cleanupGsap?.();
    };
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
            01 / Discover
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            How Ideas Connect Across Topics.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
            Scroll through the four pillars below or pick a topic to see how geometry, algebra,
            calculus, and vectors fit together.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Sticky 3D Viewport (lazy mounted near viewport) */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F5F5] dark:border-white/[0.1] dark:bg-[#141414] sm:aspect-square">
              {nearViewport ? (
                <DiscoverCanvas
                  progressRef={progressRef}
                  reducedMotion={quality.reducedMotion}
                  dpr={quality.dpr}
                  theme={theme}
                />
              ) : (
                <div className="h-full w-full" aria-hidden="true" />
              )}

              <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-3 rounded-xl border border-black/[0.08] bg-white/90 px-3.5 py-2 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#050505]/90">
                <img
                  src="/assets/posters/golden-spiral-poster.webp"
                  alt=""
                  aria-hidden="true"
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
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveChapter(idx);
                    progressRef.current = (idx + 0.5) / CHAPTERS.length;
                  }}
                  className="block w-full py-7 text-left transition-colors first:pt-0 last:pb-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5]"
                >
                  <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
                    <span>
                      {ch.step} &bull; {ch.tag}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive
                          ? "bg-[#111111] dark:bg-[#F5F5F5]"
                          : "bg-black/20 dark:bg-white/25"
                      }`}
                    />
                  </div>

                  <h3
                    className={`mt-2.5 font-display text-2xl font-semibold tracking-tight transition-colors ${
                      isActive
                        ? "text-[#111111] dark:text-[#F5F5F5]"
                        : "text-[#6E6E73] dark:text-[#98989D]"
                    }`}
                  >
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
