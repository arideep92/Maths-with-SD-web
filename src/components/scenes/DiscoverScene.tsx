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
      "Congruence and 3D planes click faster when you picture angles and symmetry first.",
    latex: "V - E + F = 2",
  },
  {
    step: "02",
    tag: "Algebra",
    title: "Spot the Pattern Inside Equations",
    description:
      "Quadratics, progressions, and matrices follow clear structure rather than blind steps.",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
  },
  {
    step: "03",
    tag: "Calculus",
    title: "Measure How Things Change",
    description:
      "Limits and derivatives zoom into curves until nonlinear change reads like a straight line.",
    latex: "f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}",
  },
  {
    step: "04",
    tag: "Vectors & 3D",
    title: "Combine Direction and Distance",
    description:
      "Vectors and planes unify coordinate geometry across Class 12 boards and entrance exams.",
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

  const active = CHAPTERS[activeChapter];

  return (
    <section
      id="discover"
      ref={sectionRef}
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#292929] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#686868] dark:text-[#A1A1A1]">
            01 / Discover
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] sm:mt-3 sm:text-5xl">
            How Ideas Connect Across Topics.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* 3D Viewport: compact h-52 on mobile, sticky square on desktop */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-[#E7E7E5] bg-[#F3F3F0] dark:border-[#292929] dark:bg-[#111111] sm:h-72 lg:aspect-square lg:h-auto">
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

              <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2.5 rounded-xl border border-[#E7E7E5] bg-[#FFFFFF]/90 px-3 py-1.5 backdrop-blur-md dark:border-[#292929] dark:bg-[#080808]/90 sm:bottom-4 sm:left-4">
                <img
                  src="/assets/posters/golden-spiral-poster.webp"
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 rounded object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#686868] dark:text-[#A1A1A1]">
                    {active.step} &bull; {active.tag}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile: Compact Interactive Pillar Tabs + Single Detail Card */}
          <div className="lg:hidden">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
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
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                        : "border border-[#E7E7E5] bg-[#FFFFFF] text-[#686868] dark:border-[#292929] dark:bg-[#111111] dark:text-[#A1A1A1]"
                    }`}
                  >
                    {ch.tag}
                  </button>
                );
              })}
            </div>

            <div
              key={active.step}
              className="animate-editorial-reveal mt-4 rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] p-5 dark:border-[#292929] dark:bg-[#111111]"
            >
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {active.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                {active.description}
              </p>
              <div className="mt-3 overflow-x-auto border-t border-[#E7E7E5] pt-3 text-sm dark:border-[#292929]">
                <MathFormula latex={active.latex} />
              </div>
            </div>
          </div>

          {/* Desktop: Full 4-Chapter Editorial List */}
          <div className="hidden divide-y divide-[#E7E7E5] dark:divide-[#292929] lg:col-span-6 lg:block">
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
                  className="block w-full py-6 text-left transition-colors first:pt-0 last:pb-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5]"
                >
                  <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
                    <span>
                      {ch.step} &bull; {ch.tag}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive
                          ? "bg-[#171717] dark:bg-[#F5F5F5]"
                          : "bg-black/20 dark:bg-white/25"
                      }`}
                    />
                  </div>

                  <h3
                    className={`mt-2 font-display text-2xl font-semibold tracking-tight transition-colors ${
                      isActive
                        ? "text-[#171717] dark:text-[#F5F5F5]"
                        : "text-[#686868] dark:text-[#A1A1A1]"
                    }`}
                  >
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1] sm:text-base">
                    {ch.description}
                  </p>

                  <div className="mt-3.5 overflow-x-auto text-sm text-[#171717] dark:text-[#F5F5F5]">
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
