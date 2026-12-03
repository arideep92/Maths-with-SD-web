"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { siteConfig } from "@/config/site";

const FAQ_ITEMS = [
  {
    q: "Which classes do you teach?",
    a: "Classes 9 to 12 across school boards, plus WBJEE and JEE aspirants.",
  },
  {
    q: "Which boards do you cover?",
    a: "Primary focus is CISCE (ICSE 9–10 and ISC 11–12), alongside separate tracks for CBSE (9–12), WBBSE (9–10), and WBCHSE (11–12, where offered).",
  },
  {
    q: "Do you offer competitive examination preparation?",
    a: "Yes. WBJEE and JEE Main Mathematics are covered separately from board batches; JEE Advanced is subject to actual availability.",
  },
  {
    q: "Are classes online or offline?",
    a: `Offline classes run at ${siteConfig.contact.location}. Message on WhatsApp to confirm active batch timings and online options.`,
  },
  {
    q: "Are demo classes available?",
    a: "Introductory session availability depends on current batch schedules. Ask directly via WhatsApp.",
  },
  {
    q: "How can parents enquire about admissions?",
    a: "Send a WhatsApp message with the student's class, board, and target exam.",
  },
];

export function FaqScene() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#292929] dark:bg-[#111111] dark:text-[#F5F5F5] sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#686868] dark:text-[#A1A1A1]">
            Questions
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] sm:text-4xl">
            Frequently Asked Questions.
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#E7E7E5] border-t border-b border-[#E7E7E5] dark:divide-[#292929] dark:border-[#292929]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5]"
                >
                  <span className="font-display text-sm font-medium sm:text-base">{item.q}</span>
                  <Plus
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#686868] transition-transform duration-200 dark:text-[#A1A1A1] ${
                      isOpen ? "rotate-45 text-[#171717] dark:text-[#F5F5F5]" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
