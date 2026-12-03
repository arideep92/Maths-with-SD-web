"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DepthCard } from "@/components/ui/DepthCard";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function ApproachScene({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-approach-item]");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="border-t border-[#E2E2DF] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-22"
    >
      <div className="mx-auto max-w-5xl px-3.5 min-[360px]:px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-4xl">
            {siteConfig.approach.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-base">
            {siteConfig.approach.intro}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 md:grid-cols-3 md:gap-5">
          {siteConfig.approach.principles.map((item, idx) => (
            <div key={item.title} data-approach-item>
              <DepthCard
                reducedMotion={reducedMotion}
                tiltStrength={4}
                className="h-full p-5 sm:p-6"
              >
                <p className="font-display text-xs font-medium tracking-[0.14em] text-[#666666] dark:text-[#A1A1A1]">
                  0{idx + 1}
                </p>
                <h3 className="mt-2.5 font-display text-base font-semibold sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
                  {item.description}
                </p>
              </DepthCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
