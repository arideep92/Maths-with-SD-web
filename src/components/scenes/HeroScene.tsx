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

const HERO_PILLARS = [
  {
    index: "01",
    title: "Proof Over Memorization",
    subtitle: "Understand why every formula holds",
  },
  {
    index: "02",
    title: "CISCE, CBSE & WB Boards",
    subtitle: "Each syllabus taught separately",
  },
  {
    index: "03",
    title: "WBJEE & JEE Readiness",
    subtitle: "Analytical speed and depth",
  },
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
  const touchOffsetRef = useRef({ x: 0, y: 0 });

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

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch || typeof window === "undefined") return;
    touchOffsetRef.current = {
      x: (touch.clientX / window.innerWidth - 0.5) * 1.4,
      y: (touch.clientY / window.innerHeight - 0.5) * 1.1,
    };
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onTouchMove={handleTouchMove}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] pt-20 pb-8 text-[#111111] dark:bg-[#050505] dark:text-[#F5F5F5] sm:pt-24 sm:pb-10"
    >
      {/* Architectural Coordinate Grid & Studio Depth */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {/* Dark mode subtle background video/poster */}
        <div className="hidden h-full w-full dark:block">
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
              className="h-full w-full object-cover opacity-[0.16] grayscale"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ) : (
            <img
              src={posterSrc}
              alt=""
              className="h-full w-full object-cover opacity-[0.16] grayscale"
            />
          )}
        </div>

        {/* Light mode subtle studio gradient */}
        <div className="h-full w-full bg-[radial-gradient(circle_at_50%_42%,#F5F5F7_0%,#FFFFFF_68%)] dark:hidden" />

        {/* Mathematical drafting grid */}
        <div
          className="absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(circle at 50% 48%, black 18%, transparent 76%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 48%, black 18%, transparent 76%)",
          }}
        />

        {/* Concentric polar drafting arcs */}
        <svg
          viewBox="0 0 1200 800"
          className="absolute inset-0 h-full w-full opacity-[0.22] dark:opacity-[0.16]"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="600"
            cy="400"
            r="220"
            fill="none"
            className="stroke-[#111111]/25 dark:stroke-[#F5F5F5]/25"
            strokeDasharray="4 8"
          />
          <circle
            cx="600"
            cy="400"
            r="340"
            fill="none"
            className="stroke-[#111111]/15 dark:stroke-[#F5F5F5]/15"
          />
          <line
            x1="0"
            y1="400"
            x2="1200"
            y2="400"
            className="stroke-[#111111]/10 dark:stroke-[#F5F5F5]/10"
          />
          <line
            x1="600"
            y1="0"
            x2="600"
            y2="800"
            className="stroke-[#111111]/10 dark:stroke-[#F5F5F5]/10"
          />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-white dark:from-[#050505]/85 dark:via-transparent dark:to-[#050505]" />
      </div>

      {/* Sculpted 3D Mathematical Orrery */}
      {quality.mounted && (
        <HeroCanvas
          particleCount={quality.particleCount}
          reducedMotion={quality.reducedMotion}
          dpr={quality.dpr}
          theme={theme}
          isMobile={quality.isMobile}
          touchOffsetRef={touchOffsetRef}
        />
      )}

      {/* Refined Glassmorphic Concept Chips (Desktop) */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-hidden="true">
        <div className="absolute top-36 left-10 rounded-2xl border border-black/[0.10] bg-white/75 px-4 py-2.5 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#141414]/75 xl:left-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
            Euler&apos;s Identity
          </p>
          <div className="mt-1 text-xs text-[#111111] dark:text-[#F5F5F5]">
            <MathFormula latex="e^{i\pi} + 1 = 0" />
          </div>
        </div>

        <div className="absolute top-40 right-10 rounded-2xl border border-black/[0.10] bg-white/75 px-4 py-2.5 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#141414]/75 xl:right-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
            Calculus Connection
          </p>
          <div className="mt-1 text-xs text-[#111111] dark:text-[#F5F5F5]">
            <MathFormula latex="\int_{a}^{b} f'(x)\,dx = f(b) - f(a)" />
          </div>
        </div>
      </div>

      {/* Top Board Pill */}
      <div className="relative z-30 mx-auto flex w-full max-w-5xl justify-center px-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.10] bg-white/80 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#777777] backdrop-blur-md dark:border-white/[0.12] dark:bg-[#141414]/80 dark:text-[#929292] sm:text-[11px]">
          CISCE (ICSE &amp; ISC) &bull; CBSE &bull; WBBSE &bull; WBJEE &bull; JEE
        </span>
      </div>

      {/* Center Keynote Typography */}
      <div className="animate-editorial-reveal relative z-30 mx-auto my-auto flex max-w-4xl flex-col items-center px-4 py-8 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F5] sm:text-6xl lg:text-[4.5rem]">
          {siteConfig.hero.headline}
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#777777] dark:text-[#929292] sm:text-xl">
          {siteConfig.hero.subline}
        </p>

        {/* Mobile equation strip */}
        <div className="mt-5 inline-flex items-center gap-4 rounded-full border border-black/[0.10] bg-white/80 px-4 py-1.5 text-xs text-[#111111] backdrop-blur-md dark:border-white/[0.12] dark:bg-[#141414]/80 dark:text-[#F5F5F5] lg:hidden">
          <MathFormula latex="e^{i\pi}+1=0" />
          <span className="text-[#777777] dark:text-[#929292]">&bull;</span>
          <MathFormula latex="2x + 5 = 15" />
        </div>

        <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#courses"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#111111] px-8 py-3 text-sm font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:opacity-85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#F5F5F5] dark:text-[#050505] dark:focus-visible:outline-[#F5F5F5]"
          >
            {siteConfig.hero.primaryCta}
          </a>
          <a
            href="#meet-sd"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-black/[0.12] bg-white/85 px-8 py-3 text-sm font-medium text-[#111111] backdrop-blur-md transition-all duration-200 hover:bg-[#F5F5F7] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.14] dark:bg-[#1C1C1E]/85 dark:text-[#F5F5F5] dark:hover:bg-[#1C1C1E] dark:focus-visible:outline-[#F5F5F5]"
          >
            {siteConfig.hero.secondaryCta}
          </a>
        </div>
      </div>

      {/* Bottom Anchored Pillars + Scroll Cue */}
      <div className="relative z-30 mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="mb-6 hidden grid-cols-3 gap-6 border-t border-black/[0.10] pt-5 dark:border-white/[0.12] sm:grid">
          {HERO_PILLARS.map((item) => (
            <div key={item.index} className="text-left">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
                {item.index} / {item.title}
              </p>
              <p className="mt-1 text-xs text-[#111111] dark:text-[#F5F5F5]">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="#discover"
            aria-label="Scroll to Discover"
            className="inline-flex flex-col items-center gap-1.5 rounded-md text-[11px] font-medium uppercase tracking-[0.2em] text-[#777777] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#929292] dark:hover:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
          >
            <span>Discover</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
