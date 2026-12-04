"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MathFormula } from "@/components/ui/MathFormula";
import { MathGlyph } from "@/components/ui/MathGlyph";
import { siteConfig } from "@/config/site";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import type { ThemeMode } from "@/hooks/useTheme";

gsap.registerPlugin(ScrollTrigger);

type MathStoryCanvasComponent =
  typeof import("@/components/scenes/MathStoryCanvas").MathStoryCanvas;

export function MathStoryScene({
  quality,
  theme,
}: {
  quality: AdaptiveQuality;
  theme: ThemeMode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [nearViewport, setNearViewport] = useState(false);
  const [StoryCanvas, setStoryCanvas] =
    useState<MathStoryCanvasComponent | null>(null);

  const chapters = siteConfig.storytelling.chapters;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setNearViewport(true);
          }
        },
        { rootMargin: "220px 0px", threshold: 0.05 }
      );
      io.observe(el);
    } else {
      setNearViewport(true);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 35%",
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          scrollProgressRef.current = p;
          const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    }, sectionRef);

    return () => {
      io?.disconnect();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!nearViewport || StoryCanvas || quality.reducedMotion) return;

    let active = true;
    import("@/components/scenes/MathStoryCanvas")
      .then(({ MathStoryCanvas: LoadedCanvas }) => {
        if (active) setStoryCanvas(() => LoadedCanvas);
      })
      .catch((error: unknown) => {
        console.error("Unable to load the mathematics visualization.", error);
      });

    return () => {
      active = false;
    };
  }, [nearViewport, quality.reducedMotion, StoryCanvas]);

  const handleSelectChapter = (idx: number) => {
    setActiveIndex(idx);
    scrollProgressRef.current = idx === 0 ? 0 : idx === 1 ? 0.5 : 1;
  };

  return (
    <section
      id="mathematics"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-[#E2E2DF] bg-[#F0F0EE] py-14 text-[#171717] dark:border-[#242424] dark:bg-[#101010] dark:text-[#F5F5F5] sm:py-22"
    >
      {/* Static texture keeps the background atmospheric without decoding video */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {nearViewport && (
          <img
            src="/assets/posters/lissajous-poster.webp"
            alt=""
            decoding="async"
            fetchPriority="low"
            className="h-full w-full object-cover opacity-[0.05] grayscale invert dark:opacity-[0.04] dark:invert-0"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F0F0EE]/85 via-transparent to-[#F0F0EE]/90 dark:from-[#111111]/95 dark:via-[#111111]/35 dark:to-[#111111]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-3.5 min-[360px]:px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Sticky / Elevated 3D Storytelling Canvas */}
          <div className="lg:col-span-7">
            <div className="relative h-60 w-full overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#FAFAF8] shadow-[0_14px_38px_-20px_rgba(0,0,0,0.12)] dark:border-[#292929] dark:bg-[#0A0A0A] dark:shadow-[0_18px_48px_-24px_rgba(0,0,0,0.85)] min-[375px]:h-64 sm:h-80 lg:h-[420px]">
              {nearViewport &&
              quality.mounted &&
              !quality.reducedMotion &&
              StoryCanvas ? (
                <StoryCanvas
                  scrollProgressRef={scrollProgressRef}
                  reducedMotion={quality.reducedMotion}
                  dpr={quality.dpr}
                  theme={theme}
                  isMobile={quality.isMobile}
                  activeIndex={activeIndex}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <MathGlyph
                    variant={activeIndex === 0 ? "polyhedron" : activeIndex === 1 ? "orbit" : "graph"}
                    className="h-32 w-32 text-[#525252] dark:text-[#D4D4D4]"
                  />
                </div>
              )}

              {/* Subtle Sparse Equation Overlay Inside Visual Frame */}
              <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666666] dark:text-[#A1A1A1] sm:inset-x-4 sm:bottom-3 sm:text-xs">
                <span className="font-medium">{chapters[activeIndex].title}</span>
                <div className="max-w-full overflow-hidden">
                  <MathFormula latex={chapters[activeIndex].formula} />
                </div>
              </div>
            </div>
          </div>

          {/* Concise Three-Chapter Contextual Overlays */}
          <div className="divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF] dark:divide-[#2A2A2A] dark:border-[#2A2A2A] lg:col-span-5">
            {chapters.map((chapter, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex w-full flex-col items-start py-5 text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#171717] dark:text-[#F5F5F5] sm:text-2xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#666666] dark:text-[#A1A1A1] sm:text-base">
                    {chapter.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
