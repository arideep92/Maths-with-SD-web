"use client";

import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

const PREFILLED_WHATSAPP_MESSAGE =
  "Hello SD Sir, I would like to enquire about mathematics classes at Maths with SD.";

export function AdmissionsScene() {
  const whatsappHref = buildWhatsAppUrl(PREFILLED_WHATSAPP_MESSAGE);

  return (
    <section
      id="admissions"
      className="border-t border-black/[0.10] bg-[#F5F5F7] py-24 text-[#111111] dark:border-white/[0.12] dark:bg-[#141414] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#777777] dark:text-[#929292]">
          05 / Admissions
        </p>

        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
          Enquire on WhatsApp.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#777777] dark:text-[#929292]">
          {siteConfig.contact.enquiryNote}
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#111111] px-8 py-3.5 text-sm font-medium text-[#FFFFFF] transition-all hover:opacity-85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#F5F5F5] dark:text-[#050505] dark:focus-visible:outline-[#F5F5F5]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {/* Location & Compact Google Maps Window */}
        <div className="mx-auto mt-14 max-w-xl overflow-hidden rounded-2xl border border-black/[0.10] bg-[#FFFFFF] text-left dark:border-white/[0.12] dark:bg-[#1C1C1E]">
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#777777] dark:text-[#929292]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#777777] dark:text-[#929292]">
                  Center Location
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#111111] dark:text-[#F5F5F5] sm:text-sm">
                  {siteConfig.contact.location}
                </p>
              </div>
            </div>

            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-black/[0.10] bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-black/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.12] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:bg-white/[0.08] dark:focus-visible:outline-[#F5F5F5] sm:self-center"
            >
              <span>Open Map</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="h-48 w-full border-t border-black/[0.10] dark:border-white/[0.12] sm:h-52">
            <iframe
              title="Maths with SD Location Map: Sector 2, Bidhannagar, Kolkata"
              src={siteConfig.contact.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 dark:brightness-90 dark:contrast-105"
            />
          </div>
        </div>

        {siteConfig.contact.email && (
          <p className="mt-6 text-xs text-[#777777] dark:text-[#929292]">
            {siteConfig.contact.email}
          </p>
        )}
      </div>
    </section>
  );
}
