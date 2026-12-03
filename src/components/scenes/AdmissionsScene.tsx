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
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#292929] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#686868] dark:text-[#A1A1A1]">
          05 / Admissions
        </p>

        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] sm:mt-3 sm:text-5xl">
          Enquire on WhatsApp.
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1] sm:mt-4 sm:text-base">
          {siteConfig.contact.enquiryNote}
        </p>

        <div className="mt-7 flex justify-center sm:mt-9">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#171717] px-7 py-3 text-sm font-medium text-[#FAFAF8] transition-all hover:opacity-88 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {/* Compact Location & Google Maps Window */}
        <div className="mx-auto mt-10 max-w-xl overflow-hidden rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] text-left dark:border-[#292929] dark:bg-[#111111] sm:mt-12">
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#686868] dark:text-[#A1A1A1]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#686868] dark:text-[#A1A1A1]">
                  Center Location
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#171717] dark:text-[#F5F5F5] sm:text-sm">
                  {siteConfig.contact.location}
                </p>
              </div>
            </div>

            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#E7E7E5] bg-[#FAFAF8] px-3.5 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F3F3F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#292929] dark:bg-[#080808] dark:text-[#F5F5F5] dark:hover:bg-[#1A1A1A] dark:focus-visible:outline-[#F5F5F5] sm:self-center"
            >
              <span>Open Map</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="h-40 w-full border-t border-[#E7E7E5] dark:border-[#292929] sm:h-48">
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
          <p className="mt-5 text-xs text-[#686868] dark:text-[#A1A1A1]">
            {siteConfig.contact.email}
          </p>
        )}
      </div>
    </section>
  );
}
