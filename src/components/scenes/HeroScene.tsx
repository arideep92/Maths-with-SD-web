"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MathFormula } from "@/components/ui/MathFormula";
import { MathGlyph } from "@/components/ui/MathGlyph";
import { siteConfig } from "@/config/site";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import type { ThemeMode } from "@/hooks/useTheme";

const HeroCanvas = dynamic(
  () => import("@/components/scenes/HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false }
);

export function HeroScene({
  quality,
  theme,
}: {
  quality: AdaptiveQuality;
  theme: ThemeMode;
}) {
  const [activeIdea, setActiveIdea] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchOffsetRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let frameId = 0;
    const updateProgress = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      scrollProgressRef.current = p;
    };
    const onScroll = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!quality.mounted || quality.reducedMotion) return;

    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    let timeoutId = 0;
    let idleId: number | undefined;

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(
        () => setCanvasReady(true),
        { timeout: 700 }
      );
    } else {
      timeoutId = window.setTimeout(() => setCanvasReady(true), 150);
    }

    return () => {
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [quality.mounted, quality.reducedMotion]);

  useEffect(() => {
    if (quality.reducedMotion || !copyRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const copyTargets = copyRef.current?.querySelectorAll("[data-hero-enter]");
      if (copyTargets && copyTargets.length > 0) {
        gsap.fromTo(
          copyTargets,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      gsap.fromTo(
        stageRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.95,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [quality.reducedMotion]);

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch || typeof window === "undefined") return;
    touchOffsetRef.current = {
      x: (touch.clientX / window.innerWidth - 0.5) * 1.4,
      y: (touch.clientY / window.innerHeight - 0.5) * 1.1,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (
      quality.reducedMotion ||
      quality.isMobile ||
      e.pointerType !== "mouse" ||
      !spotlightRef.current ||
      !sectionRef.current
    ) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    spotlightRef.current.style.background = `radial-gradient(620px circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, ${
      theme === "dark"
        ? "rgba(255,255,255,0.08)"
        : "rgba(15,23,42,0.045)"
    }, transparent 66%)`;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onTouchMove={handleTouchMove}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[92dvh] w-full flex-col justify-between overflow-hidden bg-[#FAFAF8] pt-[4.5rem] pb-5 text-[#171717] dark:bg-gradient-to-b dark:from-[#111111] dark:via-[#090909] dark:to-[#050505] dark:text-[#F5F5F5] sm:min-h-[96dvh] sm:pt-24 sm:pb-10"
    >
      {/* Layered atmospheric background with monochrome lighting and coordinate grid */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <picture className="absolute inset-0 h-full w-full">
          <source
            media="(max-width: 767px)"
            srcSet="/assets/posters/hero-mobile-poster.webp"
          />
          <img
            src="/assets/posters/hero-desktop-poster.webp"
            alt=""
            decoding="async"
            fetchPriority="low"
            className="h-full w-full object-cover opacity-[0.035] grayscale invert dark:opacity-[0.11] dark:invert-0"
          />
        </picture>

        {/* Controlled monochrome gradient veil */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8]/90 via-[#FAFAF8]/78 to-[#FAFAF8] dark:from-[#101010] dark:via-[#090909] dark:to-[#050505]" />

        {/* Subtle Mathematical Coordinate Grid with Soft Radial Mask */}
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.55]"
          style={{
            backgroundImage:
              theme === "dark"
                ? "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)"
                : "linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 78% 72% at 50% 48%, black 35%, transparent 92%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 72% at 50% 48%, black 35%, transparent 92%)",
          }}
        />

        {/* Restrained neutral ambient lighting */}
        <div className="absolute -left-28 top-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.045)_0%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.055)_0%,transparent_72%)] sm:h-96 sm:w-96" />
        <div className="hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.055)_0%,rgba(255,255,255,0.015)_48%,transparent_74%)] blur-3xl dark:lg:block lg:absolute lg:right-4 lg:top-16" />

        {/* Desktop Cursor-Responsive Ambient Lighting */}
        <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
      </div>

      {/* Tasteful Mathematical Detail: Faint Geometric Construction Circles & Equations (Desktop Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden select-none overflow-hidden lg:block"
      >
        <div className="mx-auto flex max-w-6xl justify-between px-8 pt-24 text-[13px] text-[#475569]/65 dark:text-white/40">
          <div className="animate-gentle-float">
            <MathFormula latex="e^{i\pi} + 1 = 0" />
          </div>
          <div className="animate-gentle-float [animation-delay:2.2s]">
            <MathFormula latex="\int_a^b f'(x)\,dx = f(b) - f(a)" />
          </div>
        </div>

        <div className="animate-gentle-float [animation-delay:3.4s] absolute bottom-16 left-10 text-xs text-[#475569]/55 dark:text-white/30">
          <MathFormula latex="\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}" />
        </div>

        {/* Faint Coordinate Rings Behind Stage */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="absolute right-8 top-1/2 h-[380px] w-[380px] -translate-y-1/2 text-[#0F172A]/[0.05] dark:text-white/[0.06]"
        >
          <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.6" />
          <line x1="8" y1="120" x2="232" y2="120" stroke="currentColor" strokeWidth="0.5" />
          <line x1="120" y1="8" x2="120" y2="232" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Main Responsive Split Stage */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-5 px-3.5 min-[360px]:px-4 sm:gap-6 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* 3D Mathematical Universe */}
        <div
          ref={stageRef}
          className="relative order-2 flex h-[300px] w-full items-center justify-center min-[375px]:h-[320px] min-[412px]:h-[340px] sm:h-80 lg:order-2 lg:col-span-6 lg:h-[490px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.06)_0%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.09)_0%,transparent_76%)] sm:h-80 sm:w-80"
          />
          {quality.mounted && !quality.reducedMotion && canvasReady ? (
            <HeroCanvas
              particleCount={quality.particleCount}
              reducedMotion={quality.reducedMotion}
              dpr={quality.dpr}
              theme={theme}
              isMobile={quality.isMobile}
              touchOffsetRef={touchOffsetRef}
              scrollProgressRef={scrollProgressRef}
            />
          ) : (
            <HeroVisualPlaceholder />
          )}
          <div className="absolute inset-x-1 bottom-0 z-10 border-t border-white/15 bg-gradient-to-t from-[#080808]/95 via-[#080808]/85 to-transparent px-3 pt-5 pb-2 text-white sm:inset-x-5 sm:bottom-1 sm:px-4 sm:pt-6 sm:pb-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[9px] font-semibold tracking-[0.2em] text-white/55 uppercase sm:text-[10px]">
                Explore an idea
              </span>
              <span className="text-[9px] tracking-[0.14em] text-white/40 uppercase">
                0{activeIdea + 1} / 03
              </span>
            </div>
            <div
              className="mt-2 flex gap-1.5"
              role="group"
              aria-label="Choose a mathematics topic"
            >
              {siteConfig.storytelling.chapters.map((chapter, index) => (
                <button
                  key={chapter.id}
                  type="button"
                  aria-pressed={activeIdea === index}
                  onClick={() => setActiveIdea(index)}
                  className={`min-h-8 flex-1 rounded-full px-2 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    activeIdea === index
                      ? "bg-white text-[#111111]"
                      : "bg-white/[0.06] text-white/65 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  {chapter.title}
                </button>
              ))}
            </div>
            <div
              aria-label={siteConfig.storytelling.chapters[activeIdea].title}
              aria-live="polite"
              className="mt-2.5 flex min-h-9 flex-col justify-center gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
            >
              <p className="min-w-0 text-[11px] leading-snug text-white/65 sm:text-xs">
                {siteConfig.storytelling.chapters[activeIdea].caption}
              </p>
              <MathFormula
                latex={siteConfig.storytelling.chapters[activeIdea].formula}
                className="shrink-0 text-center text-xs text-white sm:text-sm"
              />
            </div>
          </div>
        </div>

        {/* Editorial Headline, Improved Supporting Text Readability & Elevated CTAs */}
        <div
          ref={copyRef}
          className="relative order-1 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.035)_0%,transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_70%)]"
          />

          <h1
            data-hero-enter
            className="font-display text-[clamp(2.35rem,12vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#171717] dark:text-[#F8FAFC] sm:text-5xl lg:text-[58px]"
          >
            {siteConfig.hero.headline}
          </h1>

          <p
            data-hero-enter
            className="mt-3 max-w-[22rem] text-[15px] leading-[1.55] text-[#475569] dark:text-[#CBD5E1] min-[360px]:text-base sm:mt-4 sm:text-lg"
          >
            {siteConfig.hero.subline}
          </p>

          <div
            data-hero-enter
            className="mt-5 grid w-full max-w-[340px] grid-cols-2 gap-2.5 sm:mt-7 sm:max-w-none sm:flex sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#courses"
              className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-[#171717] px-3 py-3 text-[13px] font-medium text-[#FAFAF8] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(0,0,0,0.24)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.45)] dark:hover:shadow-[0_16px_36px_-10px_rgba(255,255,255,0.14)] dark:focus-visible:outline-[#F5F5F5] sm:px-6 sm:text-sm"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#meet-sd"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D8D8D2] bg-[#F0F0EE]/90 px-3 py-3 text-[13px] font-medium text-[#171717] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8B8B0] hover:bg-[#E7E7E4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-white/15 dark:bg-[#171717]/85 dark:text-[#F5F5F5] dark:hover:border-white/30 dark:hover:bg-[#222222] dark:focus-visible:outline-[#F5F5F5] sm:px-6 sm:text-sm"
            >
              {siteConfig.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue -> Meet Soumen Das */}
      <div className="relative z-20 mt-4 flex justify-center">
        <a
          href="#meet-sd"
          aria-label="Scroll to Meet Soumen Das"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#475569] transition-colors hover:text-[#171717] dark:text-slate-300/80 dark:hover:text-[#F8FAFC]"
        >
          <span>Meet Soumen Das</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function HeroVisualPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="absolute aspect-square h-[68%] max-h-[320px] rounded-full border border-[#737373]/15 dark:border-white/10" />
      <div className="absolute aspect-square h-[58%] max-h-[270px] rounded-full border border-[#737373]/30 dark:border-white/20 [transform:perspective(700px)_rotateX(67deg)_rotateZ(-24deg)]" />
      <div className="animate-gentle-float">
        <MathGlyph
          variant="polyhedron"
          animated={false}
          className="h-36 w-36 text-[#525252] dark:text-[#D4D4D4] sm:h-48 sm:w-48"
        />
      </div>
    </div>
  );
}
