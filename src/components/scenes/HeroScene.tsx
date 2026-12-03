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
      x: (touch.clientX / window.innerWidth - 0.5) * 1.3,
      y: (touch.clientY / window.innerHeight - 0.5) * 1.0,
    };
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onTouchMove={handleTouchMove}
      className="relative flex min-h-[92dvh] w-full flex-col justify-between overflow-hidden bg-[#FAFAF8] pt-20 pb-6 text-[#171717] dark:bg-[#080808] dark:text-[#F5F5F5] sm:min-h-[100dvh] sm:pt-24 sm:pb-10"
    >
      {/* Architectural Coordinate Grid & Studio Depth */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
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
              className="h-full w-full object-cover opacity-[0.15] grayscale"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ) : (
            <img
              src={posterSrc}
              alt=""
              className="h-full w-full object-cover opacity-[0.15] grayscale"
            />
          )}
        </div>

        {/* Warm editorial studio gradient in Light Mode */}
        <div className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,#F1F1EC_0%,#FAFAF8_68%)] dark:hidden" />

        {/* Subtle drafting grid */}
        <div
          className="absolute inset-0 opacity-[0.55] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(circle at 50% 45%, black 18%, transparent 76%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 45%, black 18%, transparent 76%)",
          }}
        />

        <svg
          viewBox="0 0 1200 800"
          className="absolute inset-0 h-full w-full opacity-[0.25] dark:opacity-[0.16]"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="600"
            cy="400"
            r="220"
            fill="none"
            className="stroke-[#171717]/20 dark:stroke-[#F5F5F5]/20"
            strokeDasharray="4 8"
          />
          <circle
            cx="600"
            cy="400"
            r="340"
            fill="none"
            className="stroke-[#171717]/12 dark:stroke-[#F5F5F5]/12"
          />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8]/75 via-transparent to-[#FAFAF8] dark:from-[#080808]/85 dark:via-transparent dark:to-[#080808]" />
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

      {/* Concept Chips (Desktop lg+) */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-hidden="true">
        <div className="absolute top-36 left-10 rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF]/85 px-4 py-2.5 backdrop-blur-md dark:border-[#292929] dark:bg-[#111111]/80 xl:left-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
            Euler&apos;s Identity
          </p>
          <div className="mt-1 text-xs text-[#171717] dark:text-[#F5F5F5]">
            <MathFormula latex="e^{i\pi} + 1 = 0" />
          </div>
        </div>

        <div className="absolute top-40 right-10 rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF]/85 px-4 py-2.5 backdrop-blur-md dark:border-[#292929] dark:bg-[#111111]/80 xl:right-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
            Calculus Connection
          </p>
          <div className="mt-1 text-xs text-[#171717] dark:text-[#F5F5F5]">
            <MathFormula latex="\int_{a}^{b} f'(x)\,dx = f(b) - f(a)" />
          </div>
        </div>
      </div>

      {/* Top Board Pill */}
      <div className="relative z-30 mx-auto flex w-full max-w-5xl justify-center px-4">
        <span className="inline-flex items-center rounded-full border border-[#E7E7E5] bg-[#FFFFFF]/85 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#686868] backdrop-blur-md dark:border-[#292929] dark:bg-[#111111]/85 dark:text-[#A1A1A1] sm:px-4 sm:py-1.5 sm:text-[11px]">
          CISCE &bull; CBSE &bull; WBBSE &bull; WBJEE &bull; JEE
        </span>
      </div>

      {/* Center Keynote Typography */}
      <div className="animate-editorial-reveal relative z-30 mx-auto my-auto flex max-w-4xl flex-col items-center px-4 py-6 text-center sm:px-6 sm:py-8">
        <h1 className="font-display text-[1.95rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#171717] dark:text-[#F5F5F5] min-[390px]:text-[2.2rem] sm:text-6xl lg:text-[4.5rem]">
          {siteConfig.hero.headline}
        </h1>

        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#686868] dark:text-[#A1A1A1] sm:mt-5 sm:max-w-xl sm:text-xl">
          {siteConfig.hero.subline}
        </p>

        {/* Compact Mobile Equation Pill */}
        <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#E7E7E5] bg-[#FFFFFF]/90 px-3.5 py-1 text-xs text-[#171717] backdrop-blur-md dark:border-[#292929] dark:bg-[#111111]/85 dark:text-[#F5F5F5] lg:hidden">
          <MathFormula latex="e^{i\pi}+1=0" />
          <span className="text-[#686868] dark:text-[#A1A1A1]">&bull;</span>
          <MathFormula latex="2x + 5 = 15" />
        </div>

        <div className="mt-7 flex w-full max-w-[290px] flex-col gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3">
          <a
            href="#courses"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#171717] px-7 py-3 text-sm font-medium text-[#FAFAF8] transition-all duration-200 hover:opacity-88 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5]"
          >
            {siteConfig.hero.primaryCta}
          </a>
          <a
            href="#meet-sd"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#E7E7E5] bg-[#FFFFFF]/90 px-7 py-3 text-sm font-medium text-[#171717] backdrop-blur-md transition-all duration-200 hover:bg-[#F3F3F0] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#292929] dark:bg-[#111111]/90 dark:text-[#F5F5F5] dark:hover:bg-[#1A1A1A] dark:focus-visible:outline-[#F5F5F5]"
          >
            {siteConfig.hero.secondaryCta}
          </a>
        </div>
      </div>

      {/* Bottom Pillars (Desktop/Tablet) + Scroll Cue */}
      <div className="relative z-30 mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="mb-5 hidden grid-cols-3 gap-6 border-t border-[#E7E7E5] pt-5 dark:border-[#292929] sm:grid">
          {HERO_PILLARS.map((item) => (
            <div key={item.index} className="text-left">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
                {item.index} / {item.title}
              </p>
              <p className="mt-1 text-xs text-[#171717] dark:text-[#F5F5F5]">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="#discover"
            aria-label="Scroll to Discover"
            className="inline-flex flex-col items-center gap-1 rounded-md text-[11px] font-medium uppercase tracking-[0.2em] text-[#686868] transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
          >
            <span>Discover</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
