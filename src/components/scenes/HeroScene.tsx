"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import { MathFormula } from "@/components/ui/MathFormula";
import { siteConfig } from "@/config/site";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import type { ThemeMode } from "@/hooks/useTheme";

const HeroCanvas = dynamic(
  () => import("@/components/scenes/HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false }
);

const EQUATION_BADGES = [
  { latex: "e^{i\\pi} + 1 = 0", pos: "top-28 left-8 lg:left-14" },
  { latex: "\\int_{a}^{b} f'(x)\\,dx = f(b)-f(a)", pos: "top-32 right-8 lg:right-14" },
  { latex: "\\lim_{x\\to 0}\\frac{\\sin x}{x}=1", pos: "bottom-28 right-10 lg:right-16" },
];

export function HeroScene({
  quality,
  theme,
}: {
  quality: AdaptiveQuality;
  theme: ThemeMode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = quality.isMobile
    ? "/assets/videos/hero/hero-mobile.mp4"
    : "/assets/videos/hero/hero-desktop.mp4";
  const posterSrc = quality.isMobile
    ? "/assets/posters/hero-mobile-poster.webp"
    : "/assets/posters/hero-desktop-poster.webp";

  useEffect(() => {
    const el = sectionRef.current;
    const vid = videoRef.current;
    if (!el || !vid || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [quality.enableHeavy3D, videoSrc]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] pt-24 pb-10 text-[#111111] dark:bg-[#050505] dark:text-[#F5F5F5]"
    >
      {/* Subtle monochrome motion texture: poster on SSR/lite, single compressed MP4 only after mount */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {quality.enableHeavy3D ? (
          <video
            ref={videoRef}
            key={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterSrc}
            className="h-full w-full object-cover opacity-[0.07] grayscale invert dark:opacity-[0.18] dark:invert-0"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <img
            src={posterSrc}
            alt=""
            className="h-full w-full object-cover opacity-[0.07] grayscale invert dark:opacity-[0.18] dark:invert-0"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white dark:from-[#050505]/85 dark:via-[#050505]/45 dark:to-[#050505]" />
      </div>

      {/* Restrained Monochrome 3D Sculpture (mounted post-hydration when motion is allowed) */}
      {quality.mounted && (
        <HeroCanvas
          particleCount={quality.particleCount}
          reducedMotion={quality.reducedMotion}
          dpr={quality.dpr}
          theme={theme}
        />
      )}

      {/* Quiet Editorial Mathematical Expressions on Larger Viewports */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-hidden="true">
        {EQUATION_BADGES.map((eq, idx) => (
          <div
            key={idx}
            className={`absolute ${eq.pos} text-xs text-[#6E6E73] dark:text-[#98989D]`}
          >
            <MathFormula latex={eq.latex} />
          </div>
        ))}
      </div>

      {/* Top Eyebrow */}
      <div className="relative z-30 mx-auto w-full max-w-5xl px-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#6E6E73] dark:text-[#98989D]">
          ICSE &bull; ISC &bull; CBSE &bull; WBBSE &bull; WBJEE &bull; JEE
        </p>
      </div>

      {/* Center Keynote Typography (visible immediately on SSR for fast LCP) */}
      <div className="relative z-30 mx-auto my-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5] sm:text-6xl lg:text-7xl">
          THE WORLD RUNS ON MATHEMATICS.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D] sm:text-xl">
          {siteConfig.brand.tagline} {siteConfig.brand.storyLine}
        </p>

        <div className="mt-10 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#courses"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#111111] px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#F5F5F5] dark:text-[#050505] dark:focus-visible:outline-[#F5F5F5]"
          >
            Explore Courses
          </a>
          <a
            href="#admissions"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-black/[0.15] bg-white/60 px-7 py-3 text-sm font-medium text-[#111111] backdrop-blur-md transition-colors hover:bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.18] dark:bg-[#141414]/70 dark:text-[#F5F5F5] dark:hover:bg-[#141414] dark:focus-visible:outline-[#F5F5F5]"
          >
            Admissions
          </a>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <div className="relative z-30 flex justify-center">
        <a
          href="#discover"
          aria-label="Scroll to Discover"
          className="inline-flex flex-col items-center gap-1.5 rounded-md text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E6E73] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#98989D] dark:hover:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
        >
          <span>Discover</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
