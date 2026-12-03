"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function MeetSDScene({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const portrait = portraitWrapRef.current;
    const img = portraitImgRef.current;
    const details = detailsRef.current;
    if (!el || !portrait || !img || !details || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Soft entrance as section enters viewport, keeping typography crisp
      gsap.fromTo(
        portrait,
        { opacity: 0.35, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );

      // Gentle portrait fade-away & subtle parallax as visitor scrolls past
      gsap.to(img, {
        opacity: 0.42,
        scale: 1.04,
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "bottom 55%",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      const revealBlocks = details.querySelectorAll("[data-sd-reveal]");
      if (revealBlocks.length > 0) {
        gsap.fromTo(
          revealBlocks,
          { opacity: 0.25, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Soumen Sir, I would like to enquire about mathematics classes at Maths with SD."
  );

  return (
    <section
      id="meet-sd"
      ref={sectionRef}
      className="border-t border-[#E2E2DF] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-22"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Portrait with soft lighting vignette and continuous GSAP fade-in / fade-away */}
          <div ref={portraitWrapRef} className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#F0F0EE] dark:border-[#2A2A2A] dark:bg-[#171717]">
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#171717]">
                <img
                  ref={portraitImgRef}
                  src={siteConfig.teacher.portraitPath}
                  alt={siteConfig.teacher.name}
                  width={620}
                  height={643}
                  loading="lazy"
                  className="h-full w-full object-cover object-top will-change-transform"
                />
                {/* Soft cinematic edge vignette keeping portrait grounded in both themes */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F0F0EE] via-transparent to-black/15 dark:from-[#171717] dark:to-black/25"
                />
              </div>

              {/* Verified identity stays crisp and readable at all scroll positions */}
              <div className="px-5 pt-3 pb-5">
                <h2 className="font-display text-lg font-semibold text-[#171717] dark:text-[#F5F5F5]">
                  {siteConfig.teacher.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
                  {siteConfig.teacher.qualification}
                  <br />
                  {siteConfig.teacher.university}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Teacher Philosophy & Verified Profile */}
          <div ref={detailsRef} className="lg:col-span-8">
            <div data-sd-reveal>
              <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                {siteConfig.teacher.headline}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-base">
                {siteConfig.teacher.philosophy}
              </p>
            </div>

            <dl
              data-sd-reveal
              className="mt-7 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF] dark:divide-[#2A2A2A] dark:border-[#2A2A2A]"
            >
              {siteConfig.teacher.profileRows.map((row) => (
                <div
                  key={row.label}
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

            <div data-sd-reveal className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-medium text-[#FAFAF8] transition-opacity hover:opacity-88 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
