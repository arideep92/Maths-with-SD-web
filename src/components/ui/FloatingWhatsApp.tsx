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
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-black/[0.12] bg-white/90 px-4 text-xs font-medium text-[#111111] shadow-sm backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F5F7] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.14] dark:bg-[#1C1C1E]/90 dark:text-[#F5F5F5] dark:hover:bg-[#1C1C1E] dark:focus-visible:outline-[#F5F5F5] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
