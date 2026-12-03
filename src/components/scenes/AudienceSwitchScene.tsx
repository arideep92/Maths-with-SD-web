"use client";

import { useState } from "react";

type AudienceRole = "students" | "parents";

const AUDIENCE_CONTENT: Record<
  AudienceRole,
  {
    label: string;
    lead: string;
    points: { title: string; detail: string }[];
  }
> = {
  students: {
    label: "Students",
    lead: "Built so mathematics feels logical rather than intimidating.",
    points: [
      {
        title: "Conceptual Understanding",
        detail:
          "Every chapter starts from why a formula works, so you are not forced to memorize disconnected steps.",
      },
      {
        title: "Problem-Solving Habits",
        detail:
          "Learn how to read a problem, spot what information matters, and choose a clean method under time pressure.",
      },
      {
        title: "Exam Preparation",
        detail:
          "Practice matches your actual board or entrance format, from ICSE/ISC written steps to WBJEE/JEE speed.",
      },
      {
        title: "Asking Questions Openly",
        detail:
          "Doubts are welcomed during concept sessions; feel free to ask about doubt-clearing support directly on WhatsApp.",
      },
    ],
  },
  parents: {
    label: "Parents",
    lead: "Clear structure, transparent board alignment, and direct communication.",
    points: [
      {
        title: "Teaching Methodology",
        detail:
          "Focuses on steady foundational clarity rather than rushing through formula shortcuts.",
      },
      {
        title: "Board & Exam Separation",
        detail:
          "ICSE & ISC (CISCE), CBSE, WBBSE, WBCHSE, WBJEE, and JEE follow distinct syllabi and are taught accordingly.",
      },
      {
        title: "Structured Practice",
        detail:
          "Students work through guided problems and board-aligned exercises; ask directly on WhatsApp for current assessment details.",
      },
      {
        title: "Admissions & Location",
        detail:
          "Direct admissions communication via WhatsApp, with classes anchored at Sector 2, Bidhannagar, Kolkata.",
      },
    ],
  },
};

export function AudienceSwitchScene() {
  const [role, setRole] = useState<AudienceRole>("students");
  const current = AUDIENCE_CONTENT[role];

  return (
    <section
      aria-labelledby="audience-heading"
      className="border-t border-black/[0.10] bg-[#FFFFFF] py-20 text-[#111111] dark:border-white/[0.12] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#777777] dark:text-[#929292]">
              Perspective
            </p>
            <h2
              id="audience-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl"
            >
              WHO ARE YOU EXPLORING THIS FOR?
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose Student or Parent perspective"
            className="inline-flex rounded-full border border-black/[0.10] bg-[#F5F5F7] p-1 dark:border-white/[0.12] dark:bg-[#141414]"
          >
            {(["students", "parents"] as const).map((item) => {
              const active = role === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRole(item)}
                  className={`min-h-[40px] rounded-full px-6 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5] ${
                    active
                      ? "bg-[#111111] text-[#FFFFFF] shadow-sm dark:bg-[#F5F5F5] dark:text-[#050505]"
                      : "text-[#777777] hover:text-[#111111] dark:text-[#929292] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  {AUDIENCE_CONTENT[item].label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={role}
          role="tabpanel"
          aria-label={current.label}
          className="animate-editorial-reveal mt-10 rounded-2xl border border-black/[0.10] bg-[#F5F5F7] p-6 dark:border-white/[0.12] dark:bg-[#141414] sm:p-10"
        >
          <p className="font-display text-lg font-medium text-[#111111] dark:text-[#F5F5F5] sm:text-xl">
            {current.lead}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {current.points.map((pt) => (
              <div
                key={pt.title}
                className="border-t border-black/[0.10] pt-4 dark:border-white/[0.12]"
              >
                <h3 className="font-display text-sm font-semibold">{pt.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#929292]">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
