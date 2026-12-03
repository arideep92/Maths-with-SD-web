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
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.95,
          delay: 0.1,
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
    if (quality.reducedMotion || e.pointerType !== "mouse" || !spotlightRef.current || !sectionRef.current) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    spotlightRef.current.style.background = `radial-gradient(560px circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, ${
      theme === "dark" ? "rgba(255,255,255,0.065)" : "rgba(0,0,0,0.035)"
    }, transparent 65%)`;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onTouchMove={handleTouchMove}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[88dvh] w-full flex-col justify-between overflow-hidden bg-[#FAFAF8] pt-18 pb-7 text-[#171717] dark:bg-[#080808] dark:text-[#F5F5F5] sm:min-h-[96dvh] sm:pt-24 sm:pb-10"
    >
      {/* Background Neutral Monochrome Video Layer + Surface Veil */}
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
            className="h-full w-full object-cover opacity-[0.06] grayscale invert dark:opacity-[0.2] dark:invert-0"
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
            className="h-full w-full object-cover opacity-[0.06] grayscale invert dark:opacity-[0.2] dark:invert-0"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8]/85 via-[#FAFAF8]/65 to-[#FAFAF8] dark:from-[#080808]/80 dark:via-[#080808]/50 dark:to-[#080808]" />
        {/* Subtle Mouse-Following Atmospheric Lighting */}
        <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
      </div>

      {/* Sparse Floating Mathematical Equations (Desktop Margins Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 z-10 hidden select-none justify-between px-8 text-[13px] text-[#666666]/45 dark:text-[#A1A1A1]/35 lg:flex"
      >
        <div className="animate-gentle-float">
          <MathFormula latex="e^{i\pi} + 1 = 0" />
        </div>
        <div className="animate-gentle-float [animation-delay:2.2s]">
          <MathFormula latex="\int_a^b f'(x)\,dx = f(b) - f(a)" />
        </div>
      </div>

      {/* Main Responsive Split Stage */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-5 px-3.5 min-[360px]:px-4 sm:gap-6 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* 3D Mathematical Universe with Subtle Layered Ambient Glow */}
        <div
          ref={stageRef}
          className="relative order-1 flex h-52 w-full items-center justify-center min-[375px]:h-56 sm:h-72 lg:order-2 lg:col-span-6 lg:h-[470px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.06)_0%,transparent_72%)] blur-xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.085)_0%,transparent_72%)] sm:h-72 sm:w-72"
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

        {/* Editorial Headline & Two Actions */}
        <div
          ref={copyRef}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left"
        >
          <h1
            data-hero-enter
            className="font-display text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#171717] dark:text-[#F5F5F5] min-[360px]:text-3xl min-[390px]:text-4xl sm:text-5xl lg:text-[56px]"
          >
            {siteConfig.hero.headline}
          </h1>

          <p
            data-hero-enter
            className="mt-3.5 max-w-md text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:mt-4 sm:text-lg"
          >
            {siteConfig.hero.subline}
          </p>

          <div
            data-hero-enter
            className="mt-6 flex w-full max-w-[300px] flex-col gap-2.5 sm:mt-7 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#courses"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-[#FAFAF8] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-92 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:shadow-[0_10px_24px_-12px_rgba(255,255,255,0.25)] dark:focus-visible:outline-[#F5F5F5]"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#meet-sd"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#E2E2DF] bg-[#F0F0EE] px-6 py-3 text-sm font-medium text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E7E4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] dark:hover:bg-[#222222] dark:focus-visible:outline-[#F5F5F5]"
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
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#666666] transition-colors hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
        >
          <span>Meet Soumen Das</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
