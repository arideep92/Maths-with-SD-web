"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

const PREFILLED_WHATSAPP_MESSAGE =
  "Hello SD Sir, I would like to enquire about mathematics classes at Maths with SD.";

export function AdmissionsScene() {
  const whatsappHref = buildWhatsAppUrl(PREFILLED_WHATSAPP_MESSAGE);

  return (
    <section
      id="admissions"
      className="border-t border-black/[0.08] bg-[#FFFFFF] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
          05 &mdash; Admissions
        </p>

        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
          Begin With a Direct Conversation.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
          {siteConfig.contact.enquiryNote} Share your board, class, and target examination directly on
          WhatsApp.
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#111111] px-8 py-3.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-85 dark:bg-[#F5F5F5] dark:text-[#050505]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 opacity-70" />
          </a>
        </div>

        <p className="mt-6 text-xs text-[#6E6E73] dark:text-[#98989D]">
          {siteConfig.contact.location}
          {siteConfig.contact.email ? ` • ${siteConfig.contact.email}` : ""}
        </p>
      </div>
    </section>
  );
}
