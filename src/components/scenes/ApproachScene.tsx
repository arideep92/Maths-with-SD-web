"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DepthCard } from "@/components/ui/DepthCard";
import { siteConfig } from "@/config/site";
import { MathGlyph } from "@/components/ui/MathGlyph";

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

        <div className="mt-5 divide-y divide-[#E2E2DF] border-y border-[#E2E2DF] md:hidden dark:divide-[#2A2A2A] dark:border-[#2A2A2A]">
          {[
            ["Conceptual Understanding", "Build clarity around the idea before using formulas."],
            ["Step-by-Step Problem Solving", "Learn to approach and solve unfamiliar questions calmly."],
            ["Board-Aligned Preparation", "Practise for the syllabus and exam format you are studying."],
          ].map(([title, description], idx) => (
            <div key={title} className="flex items-center gap-3 py-3.5">
              <MathGlyph
                variant={idx === 0 ? "polyhedron" : idx === 1 ? "graph" : "orbit"}
                className="h-10 w-10 text-[#777777] dark:text-[#A1A1A1]"
              />
              <div>
                <h3 className="font-display text-[15px] font-semibold">{title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:mt-9 md:grid md:grid-cols-3 md:gap-5">
          {siteConfig.approach.principles.map((item, idx) => (
            <div key={item.title} data-approach-item>
              <DepthCard
                reducedMotion={reducedMotion}
                tiltStrength={4}
                className="h-full p-4 md:p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-xs font-medium tracking-[0.14em] text-[#666666] dark:text-[#A1A1A1]">
                    0{idx + 1}
                  </p>
                  <MathGlyph
                    variant={idx === 0 ? "polyhedron" : idx === 1 ? "graph" : "orbit"}
                    className="h-12 w-12 text-[#777777] dark:text-[#A1A1A1]"
                  />
                </div>
                <h3 className="font-display text-[15px] font-semibold md:mt-2.5 md:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#666666] md:mt-2 md:text-sm dark:text-[#A1A1A1]">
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
