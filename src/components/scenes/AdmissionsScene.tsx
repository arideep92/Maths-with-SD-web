"use client";

import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

const PREFILLED_WHATSAPP_MESSAGE =
  "Hello Soumen Sir, I would like to enquire about mathematics classes at Maths with SD.";

export function AdmissionsScene() {
  const whatsappHref = buildWhatsAppUrl(PREFILLED_WHATSAPP_MESSAGE);

  return (
    <section
      id="contact"
      className="border-t border-[#E2E2DF] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Contact &amp; Admissions
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-base">
          {siteConfig.contact.enquiryNote}
        </p>

        <div className="mt-6 flex justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#171717] px-7 py-3 text-sm font-medium text-[#FAFAF8] transition-opacity hover:opacity-88 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {/* Location & Compact Google Maps Window */}
        <div className="mx-auto mt-8 max-w-xl overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#F0F0EE] text-left dark:border-[#2A2A2A] dark:bg-[#171717]">
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#666666] dark:text-[#A1A1A1]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#171717] dark:text-[#F5F5F5] sm:text-sm">
                {siteConfig.contact.location}
              </p>
            </div>

            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-[#E2E2DF] bg-[#FAFAF8] px-3.5 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#E7E7E4] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#222222] sm:self-center"
            >
              <span>Open Map</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="h-40 w-full border-t border-[#E2E2DF] dark:border-[#2A2A2A] sm:h-48">
            <iframe
              title="Maths with SD Location Map: Sector 2, Bidhannagar, Kolkata"
              src={siteConfig.contact.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 dark:brightness-90 dark:contrast-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
