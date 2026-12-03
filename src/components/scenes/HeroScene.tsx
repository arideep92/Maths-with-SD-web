"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MathFormula } from "@/components/ui/MathFormula";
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
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchOffsetRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  const videoSrc = quality.isMobile
    ? "/assets/videos/hero/hero-mobile.mp4"
    : "/assets/videos/hero/hero-desktop.mp4";
  const posterSrc = quality.isMobile
    ? "/assets/posters/hero-mobile-poster.webp"
    : "/assets/posters/hero-desktop-poster.webp";

  useEffect(() => {
    const el = sectionRef.current;
    const vid = videoRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      scrollProgressRef.current = p;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let io: IntersectionObserver | undefined;
    if (vid && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [quality.enableHeavy3D, videoSrc]);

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
        ? "rgba(56,189,248,0.11)"
        : "rgba(37,99,235,0.045)"
    }, transparent 66%)`;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onTouchMove={handleTouchMove}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[88dvh] w-full flex-col justify-between overflow-hidden bg-[#FAFAF8] pt-[4.5rem] pb-7 text-[#171717] dark:bg-gradient-to-b dark:from-[#0A0F1A] dark:via-[#0B1220] dark:to-[#080808] dark:text-[#F5F5F5] sm:min-h-[96dvh] sm:pt-24 sm:pb-10"
    >
      {/* Layered Atmospheric Background: Video Texture + Midnight-Blue Lighting + Coordinate Grid */}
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
            className="h-full w-full object-cover opacity-[0.06] grayscale invert dark:opacity-[0.22] dark:invert-0"
          >
            {!quality.isMobile && (
              <source src="/assets/videos/hero/hero-desktop.webm" type="video/webm" />
            )}
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <img
            src={posterSrc}
            alt=""
            className="h-full w-full object-cover opacity-[0.06] grayscale invert dark:opacity-[0.22] dark:invert-0"
          />
        )}

        {/* Controlled Charcoal-Midnight Gradient Veil */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8]/85 via-[#FAFAF8]/65 to-[#FAFAF8] dark:from-[#0A0F1A]/80 dark:via-[#0B1220]/45 dark:to-[#080808]" />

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

        {/* Ambient Blue & Icy-Cyan Radial Depth Illuminations */}
        <div className="absolute -left-28 top-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.05)_0%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,transparent_72%)] sm:h-96 sm:w-96" />
        <div className="hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,rgba(37,99,235,0.05)_48%,transparent_74%)] blur-3xl dark:lg:block lg:absolute lg:right-4 lg:top-16" />

        {/* Desktop Cursor-Responsive Ambient Lighting */}
        <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
      </div>

      {/* Tasteful Mathematical Detail: Faint Geometric Construction Circles & Equations (Desktop Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden select-none overflow-hidden lg:block"
      >
        <div className="mx-auto flex max-w-6xl justify-between px-8 pt-24 text-[13px] text-[#475569]/65 dark:text-sky-200/45">
          <div className="animate-gentle-float">
            <MathFormula latex="e^{i\pi} + 1 = 0" />
          </div>
          <div className="animate-gentle-float [animation-delay:2.2s]">
            <MathFormula latex="\int_a^b f'(x)\,dx = f(b) - f(a)" />
          </div>
        </div>

        <div className="animate-gentle-float [animation-delay:3.4s] absolute bottom-16 left-10 text-xs text-[#475569]/55 dark:text-sky-200/35">
          <MathFormula latex="\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}" />
        </div>

        {/* Faint Coordinate Rings Behind Stage */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="absolute right-8 top-1/2 h-[380px] w-[380px] -translate-y-1/2 text-[#0F172A]/[0.05] dark:text-sky-300/[0.08]"
        >
          <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.6" />
          <line x1="8" y1="120" x2="232" y2="120" stroke="currentColor" strokeWidth="0.5" />
          <line x1="120" y1="8" x2="120" y2="232" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Main Responsive Split Stage */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-5 px-3.5 min-[360px]:px-4 sm:gap-6 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* 3D Mathematical Universe with Multi-Layer Cyan/Blue Ambient Halo */}
        <div
          ref={stageRef}
          className="relative order-1 flex h-56 w-full items-center justify-center min-[375px]:h-60 sm:h-80 lg:order-2 lg:col-span-6 lg:h-[490px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.09)_0%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(59,130,246,0.1)_46%,transparent_76%)] sm:h-80 sm:w-80"
          />
          {quality.mounted && (
            <HeroCanvas
              particleCount={quality.particleCount}
              reducedMotion={quality.reducedMotion}
              dpr={quality.dpr}
              theme={theme}
              isMobile={quality.isMobile}
              touchOffsetRef={touchOffsetRef}
              scrollProgressRef={scrollProgressRef}
            />
          )}
        </div>

        {/* Editorial Headline, Improved Supporting Text Readability & Elevated CTAs */}
        <div
          ref={copyRef}
          className="relative order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.04)_0%,transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(59,130,246,0.1)_0%,transparent_70%)]"
          />

          <h1
            data-hero-enter
            className="font-display text-[28px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#171717] dark:text-[#F8FAFC] min-[360px]:text-3xl min-[390px]:text-4xl sm:text-5xl lg:text-[58px]"
          >
            {siteConfig.hero.headline}
          </h1>

          <p
            data-hero-enter
            className="mt-3.5 max-w-md text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:mt-4 sm:text-lg"
          >
            {siteConfig.hero.subline}
          </p>

          <div
            data-hero-enter
            className="mt-6 flex w-full max-w-[300px] flex-col gap-2.5 sm:mt-7 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#courses"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(37,99,235,0.38)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F8FAFC] dark:text-[#080B12] dark:shadow-[0_12px_28px_-12px_rgba(56,189,248,0.32)] dark:hover:shadow-[0_16px_36px_-10px_rgba(56,189,248,0.52)] dark:focus-visible:outline-[#F8FAFC]"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#meet-sd"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#D8D8D2] bg-[#F0F0EE]/90 px-6 py-3 text-sm font-medium text-[#171717] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8B8B0] hover:bg-[#E7E7E4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-sky-300/20 dark:bg-slate-900/75 dark:text-[#F8FAFC] dark:hover:border-sky-300/45 dark:hover:bg-slate-800/85 dark:focus-visible:outline-[#F8FAFC]"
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
