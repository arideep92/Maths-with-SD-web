"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { DepthCard } from "@/components/ui/DepthCard";
import { MathGlyph } from "@/components/ui/MathGlyph";
import { googleBusinessSummary, googleReviews } from "@/data/reviews";

gsap.registerPlugin(ScrollTrigger);

export function ReviewsScene({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-review-reveal]");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const total = googleReviews.length;
  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const toggleExpand = (id: string) => {
    setExpandedIds((prevMap) => ({ ...prevMap, [id]: !prevMap[id] }));
  };

  // Three cards on desktop wrapping cleanly from activeIndex; single card on mobile
  const desktopSlice = [
    googleReviews[activeIndex % total],
    googleReviews[(activeIndex + 1) % total],
    googleReviews[(activeIndex + 2) % total],
  ];

  const renderCard = (review: (typeof googleReviews)[number]) => {
    const isExpanded = Boolean(expandedIds[review.id]);
    const isLong = review.text.length > 235;
    const displayText =
      isExpanded || !isLong ? review.text : `${review.text.slice(0, 230).trimEnd()}...`;

    return (
      <DepthCard
        key={review.id}
        reducedMotion={reducedMotion}
        tiltStrength={3.5}
        className="flex h-full flex-col justify-between p-5 sm:p-6"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: review.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-3.5 w-3.5 fill-[#171717] text-[#171717] dark:fill-[#F5F5F5] dark:text-[#F5F5F5]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-[11px] text-[#666666] dark:text-[#A1A1A1]">
              {review.relativeTime}
            </span>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[#171717] dark:text-[#F5F5F5]">
            &ldquo;{displayText}&rdquo;
          </p>

          {isLong && (
            <button
              type="button"
              onClick={() => toggleExpand(review.id)}
              className="mt-2 inline-flex min-h-[32px] items-center text-xs font-medium text-[#666666] underline underline-offset-4 transition-colors hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
            >
              {isExpanded ? "Show less" : "Read full review"}
            </button>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E2E2DF] pt-3.5 dark:border-[#2A2A2A]">
          <div>
            <p className="font-display text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] sm:text-sm">
              {review.author}
            </p>
            <p className="text-[11px] text-[#666666] dark:text-[#A1A1A1]">
              Google Maps Review
            </p>
          </div>
          <a
            href={review.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${review.author} on Google Maps`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E2DF] bg-[#FAFAF8] text-[#666666] transition-colors hover:text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </DepthCard>
    );
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E2DF] bg-[#F0F0EE] py-12 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] sm:py-22"
    >
      <MathGlyph
        variant="orbit"
        className="pointer-events-none absolute right-2 top-2 h-16 w-16 text-[#777777]/10 dark:text-white/[0.07] md:right-8 md:top-8 md:h-36 md:w-36 md:text-[#777777]/15 md:dark:text-white/10"
      />
      <div className="mx-auto max-w-5xl px-3.5 min-[360px]:px-4 sm:px-6">
        <div
          data-review-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E2DF] bg-[#FAFAF8] px-3 py-1 text-xs font-medium dark:border-[#2A2A2A] dark:bg-[#080808]">
              <Star
                className="h-3.5 w-3.5 fill-[#171717] text-[#171717] dark:fill-[#F5F5F5] dark:text-[#F5F5F5]"
                aria-hidden="true"
              />
              <span>
                {googleBusinessSummary.rating.toFixed(1)} &bull;{" "}
                {googleBusinessSummary.reviewCount} Google reviews
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Student &amp; Parent Feedback
            </h2>
            <p className="mt-1.5 text-sm text-[#666666] dark:text-[#A1A1A1]">
              Verified reviews from {googleBusinessSummary.profileName} on Google Maps.
            </p>
          </div>

          <a
            href={googleBusinessSummary.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 self-start rounded-full border border-[#E2E2DF] bg-[#FAFAF8] px-4.5 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-[#E7E7E4] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#222222] sm:self-end"
          >
            <span>View All Reviews</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile Single-Card Carousel */}
        <div data-review-reveal className="mt-6 md:hidden">
          {renderCard(googleReviews[activeIndex])}
        </div>

        {/* Desktop 3-Card Carousel */}
        <div data-review-reveal className="mt-8 hidden gap-5 md:grid md:grid-cols-3">
          {desktopSlice.map((review) => renderCard(review))}
        </div>

        {/* Carousel Navigation & Dots */}
        <div
          data-review-reveal
          className="mt-5 flex items-center justify-between gap-4 sm:mt-6"
        >
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Select review">
            {googleReviews.map((r, idx) => {
              const current = idx === activeIndex;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  aria-label={`Show review by ${r.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    current
                      ? "w-6 bg-[#171717] dark:bg-[#F5F5F5]"
                      : "w-2 bg-[#C4C4BE] hover:bg-[#8E8E88] dark:bg-[#3A3A3E] dark:hover:bg-[#66666B]"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E2DF] bg-[#FAFAF8] text-[#171717] transition-colors hover:bg-[#E7E7E4] active:scale-95 dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#222222]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E2DF] bg-[#FAFAF8] text-[#171717] transition-colors hover:bg-[#E7E7E4] active:scale-95 dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#222222]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
