"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, MapPin, MessageCircle } from "lucide-react";
import { DepthCard } from "@/components/ui/DepthCard";
import { MathGlyph } from "@/components/ui/MathGlyph";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { googleBusinessSummary } from "@/data/reviews";

gsap.registerPlugin(ScrollTrigger);

const ENQUIRY_TRACKS = [
  "ICSE & ISC (CISCE)",
  "CBSE (Classes 9–12)",
  "WBBSE (Classes 9–10)",
  "WBCHSE (Classes 11–12)",
  "WBJEE / JEE Main",
  "JEE Advanced",
] as const;

export function AdmissionsScene({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedTrack, setSelectedTrack] = useState<string>(ENQUIRY_TRACKS[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-contact-reveal]");
      if (targets.length > 0) {
        gsap.fromTo(
          targets,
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

  const whatsappHref = buildWhatsAppUrl(
    `Hello Soumen Sir, I would like to enquire about batch details and availability for ${selectedTrack} at Maths with SD.`
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.location);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E2DF] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-22"
    >
      <MathGlyph
        variant="graph"
        className="pointer-events-none absolute bottom-28 right-1 h-16 w-16 text-[#777777]/10 dark:text-white/[0.07] md:right-8 md:h-28 md:w-28 md:text-[#777777]/15 md:dark:text-white/10"
      />
      <div className="mx-auto max-w-4xl px-3.5 text-center min-[360px]:px-4 sm:px-6">
        <div data-contact-reveal>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-4xl">
            Contact &amp; Admissions
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-base">
            {siteConfig.contact.enquiryNote}
          </p>
        </div>

        {/* Interactive Board / Track Selector for One-Tap WhatsApp Pre-fill */}
        <div data-contact-reveal className="mx-auto mt-6 max-w-xl">
          <p className="mb-2.5 text-xs font-medium text-[#666666] dark:text-[#A1A1A1]">
            Select board or exam to pre-fill your WhatsApp message
          </p>
          <div
            role="group"
            aria-label="Select course track for enquiry"
            className="flex flex-wrap justify-center gap-1.5 sm:gap-2"
          >
            {ENQUIRY_TRACKS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`min-h-[38px] rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-95 ${
                    active
                      ? "border-[#171717] bg-[#171717] text-[#FAFAF8] dark:border-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#080808]"
                      : "border-[#E2E2DF] bg-[#F0F0EE] text-[#666666] hover:border-[#C9C9C4] hover:text-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#A1A1A1] dark:hover:border-[#3E3E42] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        <div data-contact-reveal className="mt-6 flex justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2.5 rounded-full bg-[#171717] px-7 py-3 text-sm font-medium text-[#FAFAF8] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-92 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5] sm:w-auto sm:max-w-none"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Location & Compact Google Maps Window inside 3D Depth Card */}
        <div data-contact-reveal className="mx-auto mt-8 max-w-xl text-left">
          <DepthCard reducedMotion={reducedMotion} tiltStrength={2.5}>
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#666666] dark:text-[#A1A1A1]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {googleBusinessSummary.profileName}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-sm">
                    {siteConfig.contact.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[#E2E2DF] bg-[#FAFAF8] px-3 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#E7E7E4] active:scale-95 dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#222222]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border border-[#E2E2DF] bg-[#FAFAF8] px-3.5 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#E7E7E4] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#222222]"
                >
                  <span>Open Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="h-44 w-full border-t border-[#E2E2DF] dark:border-[#2A2A2A] sm:h-52">
              <iframe
                title="Maths with SD Location Map: Sector 2, Bidhannagar, Kolkata"
                src={siteConfig.contact.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 dark:brightness-90 dark:contrast-105"
              />
            </div>
          </DepthCard>
        </div>
      </div>
    </section>
  );
}
