"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { MathGlyph } from "@/components/ui/MathGlyph";

gsap.registerPlugin(ScrollTrigger);

const METHODOLOGY_GLYPHS = ["polyhedron", "graph", "orbit"] as const;

interface TiltStateProps {
  enabled: boolean;
  tiltStrength: number;
  cardRef: React.RefObject<HTMLDivElement | null>;
}

function attachTiltHandlers(
  e: React.PointerEvent<HTMLElement>,
  { enabled, tiltStrength, cardRef }: TiltStateProps
) {
  if (!enabled || e.pointerType !== "mouse" || !cardRef.current) return;
  const rect = cardRef.current.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  const rx = (0.5 - py) * tiltStrength;
  const ry = (px - 0.5) * tiltStrength;

  const el = cardRef.current;
  el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
  el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  el.style.setProperty("--ix", `${((0.5 - px) * 8).toFixed(2)}px`);
  el.style.setProperty("--iy", `${((0.5 - py) * 8).toFixed(2)}px`);
  el.style.setProperty("--spot-opacity", "1");
}

function resetTiltHandlers(el: HTMLDivElement | null) {
  if (!el) return;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
  el.style.setProperty("--ix", "0px");
  el.style.setProperty("--iy", "0px");
  el.style.setProperty("--spot-opacity", "0");
}

function MethodologyCard({
  title,
  detail,
  index,
  desktopTiltEnabled,
}: {
  title: string;
  detail: string;
  index: number;
  desktopTiltEnabled: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      data-sd-card
      style={{ perspective: "860px" }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onPointerMove={(e) =>
          attachTiltHandlers(e, {
            enabled: desktopTiltEnabled,
            tiltStrength: 5.5,
            cardRef,
          })
        }
        onPointerLeave={() => resetTiltHandlers(cardRef.current)}
        style={
          {
            "--mx": "50%",
            "--my": "50%",
            "--rx": "0deg",
            "--ry": "0deg",
            "--spot-opacity": "0",
            transform: desktopTiltEnabled
              ? "rotateX(var(--rx)) rotateY(var(--ry))"
              : undefined,
            transformStyle: "preserve-3d",
          } as React.CSSProperties
        }
        className="group relative h-full overflow-hidden rounded-xl border border-[#E2E2DF] bg-[#F0F0EE]/90 p-3.5 shadow-[0_6px_18px_-12px_rgba(0,0,0,0.08)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#B8B8B0] hover:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.14)] active:scale-[0.985] active:border-[#A1A1A1] dark:border-[#2A2A2A] dark:bg-[#171717]/90 dark:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.85)] dark:hover:border-[#555555] dark:hover:shadow-[0_18px_36px_-16px_rgba(0,0,0,0.55)] dark:active:border-[#666666]"
      >
        {/* Subtle cursor-following illumination border & radial highlight (desktop only) */}
        {desktopTiltEnabled && (
          <div
            aria-hidden="true"
            style={{
              opacity: "var(--spot-opacity)",
              background:
                "radial-gradient(240px circle at var(--mx) var(--my), rgba(255,255,255,0.12), transparent 68%)",
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] sm:text-[13px]">
              {title}
            </p>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="font-display text-[10px] font-medium tracking-wider text-[#666666]/70 dark:text-[#A1A1A1]/60"
              >
                0{index + 1}
              </span>
              <MathGlyph
                variant={METHODOLOGY_GLYPHS[index]}
                className="h-8 w-8 text-[#777777] dark:text-[#A1A1A1]"
              />
            </div>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
            {detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export function MeetSDScene({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const portraitRevealRef = useRef<HTMLDivElement>(null);
  const portraitFloatRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitClipRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  const [isFineDesktop, setIsFineDesktop] = useState(false);
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setIsFineDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const desktop3DEnabled = !reducedMotion && isFineDesktop;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const mobileViewport =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches;

    const ctx = gsap.context(() => {
      // 1. Whole section subtle fade-in once on viewport entry (no replay on scroll up/down)
      gsap.fromTo(
        el,
        { opacity: 0.72 },
        {
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );

      // 2. Portrait slide-in & sophisticated image clip/zoom reveal (once: true)
      if (portraitRevealRef.current) {
        gsap.fromTo(
          portraitRevealRef.current,
          { opacity: 0, x: mobileViewport ? 0 : -18, y: 22, scale: 0.97 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: mobileViewport ? 0.58 : 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: portraitRevealRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (portraitClipRef.current && !mobileViewport) {
        gsap.fromTo(
          portraitClipRef.current,
          { clipPath: "inset(8% 0% 0% 0% round 12px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: portraitRevealRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { scale: mobileViewport ? 1.03 : 1.08 },
          {
            scale: 1,
            duration: mobileViewport ? 0.65 : 1.05,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: portraitRevealRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      // Gentle ambient floating on desktop portrait wrapper (separated cleanly from mouse tilt)
      if (portraitFloatRef.current && desktop3DEnabled) {
        gsap.to(portraitFloatRef.current, {
          y: -6,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 3. Independent right-side staggered content choreography (once: true)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });

      const heading = el.querySelector("[data-sd-heading]");
      const desc = el.querySelector("[data-sd-desc]");
      const cards = el.querySelectorAll("[data-sd-card]");
      const rows = el.querySelectorAll("[data-sd-row]");
      const cta = el.querySelector("[data-sd-cta]");

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.54,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.38"
        );
      }

      if (cards.length > 0) {
        tl.fromTo(
          cards,
          mobileViewport
            ? { opacity: 0, y: 14 }
            : { opacity: 0, y: 20, rotateX: 8 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.56,
            stagger: 0.09,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.32"
        );
      }

      if (rows.length > 0) {
        tl.fromTo(
          rows,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.44,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.28"
        );
      }

      if (cta) {
        tl.fromTo(
          cta,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.2"
        );
      }

      // 4. Desktop-only subtle scroll parallax for background geometric symbols & lighting
      if (bgParallaxRef.current && desktop3DEnabled) {
        gsap.fromTo(
          bgParallaxRef.current,
          { y: -20 },
          {
            y: 22,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, desktop3DEnabled]);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Soumen Sir, I would like to enquire about mathematics classes at Maths with SD."
  );

  return (
    <section
      id="meet-sd"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E2DF] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-22"
    >
      {/* Subtle background depth with charcoal lighting and geometric symbols */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.045)_0%,rgba(15,23,42,0.012)_45%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.055)_0%,rgba(255,255,255,0.015)_48%,transparent_74%)] sm:h-[420px] sm:w-[420px]"
        />
        <div
          className="absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.03)_0%,transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(255,255,255,0.04)_0%,transparent_70%)] sm:h-96 sm:w-96"
        />

        {/* Soft Parallax Geometric Accent Layer (Desktop/Tablet Only for Android Perf) */}
        <div
          ref={bgParallaxRef}
          className="hidden h-full w-full select-none md:block"
        >
          <span className="animate-gentle-float absolute top-14 right-10 font-display text-2xl text-[#171717]/[0.07] dark:text-white/[0.11]">
            &sum;
          </span>
          <span className="animate-gentle-float [animation-delay:1.8s] absolute bottom-16 right-1/4 font-display text-xl text-[#171717]/[0.06] dark:text-[#F5F5F5]/[0.08]">
            &int;
          </span>
          <span className="animate-gentle-float [animation-delay:3.1s] absolute bottom-20 left-8 font-display text-xl text-[#171717]/[0.07] dark:text-white/[0.1]">
            &pi;
          </span>
          <svg
            viewBox="0 0 120 120"
            className="absolute top-1/3 right-6 h-24 w-24 text-[#171717]/[0.05] dark:text-white/[0.08]"
            fill="none"
          >
            <polygon
              points="60,8 106,34 106,86 60,112 14,86 14,34"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line x1="60" y1="8" x2="60" y2="112" stroke="currentColor" strokeWidth="0.7" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-3.5 min-[360px]:px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Physical Layered 3D Portrait Card */}
          <div ref={portraitRevealRef} className="lg:col-span-4">
            <div ref={portraitFloatRef} style={{ perspective: "1050px" }}>
              <div className="relative">
                {/* Soft layered grayscale backlight behind the physical frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 rounded-3xl bg-gradient-to-br from-black/10 via-white/5 to-transparent opacity-80 blur-xl dark:from-white/10 dark:via-white/5 dark:to-transparent"
                />

                <div
                  ref={portraitCardRef}
                  onPointerMove={(e) =>
                    attachTiltHandlers(e, {
                      enabled: desktop3DEnabled,
                      tiltStrength: 7,
                      cardRef: portraitCardRef,
                    })
                  }
                  onPointerLeave={() => resetTiltHandlers(portraitCardRef.current)}
                  style={
                    {
                      "--mx": "50%",
                      "--my": "50%",
                      "--rx": "0deg",
                      "--ry": "0deg",
                      "--ix": "0px",
                      "--iy": "0px",
                      "--spot-opacity": "0",
                      transform: desktop3DEnabled
                        ? "rotateX(var(--rx)) rotateY(var(--ry))"
                        : undefined,
                      transformStyle: "preserve-3d",
                    } as React.CSSProperties
                  }
                  className="group relative overflow-hidden rounded-2xl border border-[#DFDFDB] bg-[#F0F0EE] shadow-[0_22px_48px_-18px_rgba(0,0,0,0.2),0_8px_24px_-12px_rgba(0,0,0,0.08)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-[#B8B8B0] hover:shadow-[0_28px_56px_-18px_rgba(0,0,0,0.26),0_12px_32px_-12px_rgba(0,0,0,0.12)] active:scale-[0.985] dark:border-[#2C2C30] dark:bg-[#171717] dark:shadow-[0_26px_60px_-18px_rgba(0,0,0,0.95),0_12px_32px_-12px_rgba(0,0,0,0.5)] dark:hover:border-[#555555] dark:hover:shadow-[0_32px_68px_-18px_rgba(0,0,0,1),0_16px_40px_-12px_rgba(255,255,255,0.08)]"
                >
                  {/* Cursor specular highlight over the physical card (desktop) */}
                  {desktop3DEnabled && (
                    <div
                      aria-hidden="true"
                      style={{
                        opacity: "var(--spot-opacity)",
                        background:
                          "radial-gradient(320px circle at var(--mx) var(--my), rgba(147,197,253,0.16), transparent 64%)",
                      }}
                      className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                    />
                  )}

                  {/* Image Mid-Layer with Subtle Z-Depth & Clip Reveal */}
                  <div
                    ref={portraitClipRef}
                    className="relative aspect-[4/4] w-full overflow-hidden bg-[#171717]"
                  >
                    <img
                      ref={portraitImgRef}
                      src={siteConfig.teacher.portraitPath}
                      alt={siteConfig.teacher.name}
                      width={620}
                      height={643}
                      loading="lazy"
                      style={{
                        translate: desktop3DEnabled ? "var(--ix) var(--iy)" : undefined,
                      }}
                      className="h-full w-full scale-[1.03] object-cover object-top transition-[translate] duration-200 ease-out will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F0F0EE] via-transparent to-black/15 dark:from-[#171717] dark:to-black/25"
                    />
                  </div>

                  {/* Elevated Foreground Identity Plate */}
                  <div
                    style={{
                      transform: desktop3DEnabled ? "translateZ(18px)" : undefined,
                    }}
                    className="relative z-10 px-4 pt-3 pb-4.5 sm:px-5 sm:pb-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-lg font-semibold text-[#171717] dark:text-[#F5F5F5]">
                        {siteConfig.teacher.name}
                      </h2>
                      <MathGlyph
                        variant="polyhedron"
                        className="h-8 w-8 text-[#777777] dark:text-[#A1A1A1]"
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
                      {siteConfig.teacher.qualification}
                      <br />
                      {siteConfig.teacher.university}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Independent Staggered Content & Interactive 3D Methodology Cards */}
          <div className="lg:col-span-8">
            <div className="md:hidden">
              <p
                data-sd-desc
                className="text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1]"
              >
                I make difficult ideas clear through logical reasoning and step-by-step problem solving.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-5 text-sm font-medium text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp enquiry
              </a>
              <button
                type="button"
                aria-expanded={mobileDetailsOpen}
                onClick={() => setMobileDetailsOpen((v) => !v)}
                className="mt-3 flex min-h-[44px] w-full items-center justify-between border-y border-[#E2E2DF] py-3 text-sm font-medium dark:border-[#2A2A2A]"
              >
                <span>More about the teacher</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform ${mobileDetailsOpen ? "rotate-90" : ""}`}
                />
              </button>
              {mobileDetailsOpen && (
                <dl className="divide-y divide-[#E2E2DF] border-b border-[#E2E2DF] dark:divide-[#2A2A2A] dark:border-[#2A2A2A]">
                  {siteConfig.teacher.profileRows.slice(2).map((row) => (
                    <div key={row.label} className="py-3">
                      <dt className="text-xs font-medium text-[#666666] dark:text-[#A1A1A1]">{row.label}</dt>
                      <dd className="mt-1 text-sm font-medium">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <div className="hidden md:block">
            <h3
              data-sd-heading
              className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl"
            >
              {siteConfig.teacher.headline}
            </h3>

            <p
              data-sd-desc
              className="mt-3 max-w-2xl text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-base"
            >
              {siteConfig.teacher.philosophy}
            </p>

            {/* Three Existing Methodology Cards with 3D Perspective Tilt & Stagger */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {siteConfig.teacher.highlights.map((item, idx) => (
                <MethodologyCard
                  key={item.title}
                  title={item.title}
                  detail={item.detail}
                  index={idx}
                  desktopTiltEnabled={desktop3DEnabled}
                />
              ))}
            </div>

            {/* Verified Academic Profile Rows */}
            <dl className="mt-6 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF] dark:divide-[#2A2A2A] dark:border-[#2A2A2A]">
              {siteConfig.teacher.profileRows.map((row) => (
                <div
                  key={row.label}
                  data-sd-row
                  className="grid grid-cols-1 gap-0.5 py-3 sm:grid-cols-[150px_1fr] sm:items-baseline sm:gap-6"
                >
                  <dt className="text-xs font-medium text-[#666666] dark:text-[#A1A1A1]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#171717] dark:text-[#F5F5F5]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* WhatsApp CTA with Smooth Hover Lift & Ambient Glow */}
            <div data-sd-cta className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-medium text-[#FAFAF8] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.25)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:hover:shadow-[0_14px_30px_-10px_rgba(255,255,255,0.12)] dark:focus-visible:outline-[#F5F5F5] sm:w-auto sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
