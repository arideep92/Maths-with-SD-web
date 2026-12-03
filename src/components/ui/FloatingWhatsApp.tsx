"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hello SD Sir, I would like to enquire about classes at Maths with SD."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Maths with SD on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-[#E7E7E5] bg-[#171717] px-4 text-xs font-medium text-[#FAFAF8] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#292929] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
