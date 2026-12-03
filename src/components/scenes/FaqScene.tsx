"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { siteConfig } from "@/config/site";

const FAQ_ITEMS = [
  {
    q: "Which classes do you teach?",
    a: "School mathematics covers Classes 9 to 12 across supported boards, along with mathematics preparation for WBJEE and JEE aspirants.",
  },
  {
    q: "Which boards do you cover?",
    a: "The primary focus is CISCE (ICSE for Classes 9 to 10 and ISC for Classes 11 to 12). Separate batches or guidance are also structured for CBSE (Classes 9 to 12), WBBSE (Classes 9 to 10), and WBCHSE (Classes 11 to 12, where offered).",
  },
  {
    q: "Do you offer competitive examination preparation?",
    a: "Yes. WBJEE Mathematics and JEE Main Mathematics are covered as dedicated entrance tracks, while JEE Advanced Mathematics is offered subject to actual batch availability.",
  },
  {
    q: "Are classes online or offline?",
    a: `Classes are anchored at ${siteConfig.contact.location}. Please message on WhatsApp to confirm active offline batch timings and whether online options are currently available for your class.`,
  },
  {
    q: "Are demo classes available?",
    a: "Orientation or introductory session availability depends on the current academic calendar and batch schedule. Reach out via WhatsApp to ask before enrolling.",
  },
  {
    q: "How can parents enquire about admissions?",
    a: "Use the WhatsApp link in the Admissions section (or the floating WhatsApp button) with the student's class, board, and target examination to receive direct details.",
  },
];

export function FaqScene() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-black/[0.10] bg-[#FFFFFF] py-24 text-[#111111] dark:border-white/[0.12] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#777777] dark:text-[#929292]">
            Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
            Frequently Asked Questions.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-black/[0.10] border-t border-b border-black/[0.10] dark:divide-white/[0.12] dark:border-white/[0.12]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.q} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5]"
                >
                  <span className="font-display text-base font-medium sm:text-lg">{item.q}</span>
                  <Plus
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#777777] transition-transform duration-200 dark:text-[#929292] ${
                      isOpen ? "rotate-45 text-[#111111] dark:text-[#F5F5F5]" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl text-sm leading-relaxed text-[#777777] dark:text-[#929292]">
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
