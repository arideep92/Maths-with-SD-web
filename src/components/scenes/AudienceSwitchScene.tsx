"use client";

import { useState } from "react";

type AudienceRole = "students" | "parents";

const AUDIENCE_CONTENT: Record<
  AudienceRole,
  {
    label: string;
    points: { title: string; detail: string }[];
  }
> = {
  students: {
    label: "Students",
    points: [
      {
        title: "Concept Clarity",
        detail: "Every formula is derived in class so you understand why it works.",
      },
      {
        title: "Problem Solving",
        detail: "Learn how to break unfamiliar questions down step by step.",
      },
      {
        title: "Exam Readiness",
        detail: "Practice matched to ICSE/ISC written steps or WBJEE/JEE speed.",
      },
      {
        title: "Open Doubts",
        detail: "Questions are encouraged during sessions; ask about doubt support via WhatsApp.",
      },
    ],
  },
  parents: {
    label: "Parents",
    points: [
      {
        title: "Teaching Method",
        detail: "Steady conceptual grounding instead of rote formula memorization.",
      },
      {
        title: "Separate Board Tracks",
        detail: "CISCE, CBSE, WBBSE, WBCHSE, WBJEE, and JEE are never mixed together.",
      },
      {
        title: "Structured Practice",
        detail: "Guided problem sets aligned to each board's marking standards.",
      },
      {
        title: "Direct Contact",
        detail: "Speak directly on WhatsApp regarding batches at Sector 2, Bidhannagar.",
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
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#292929] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            id="audience-heading"
            className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-4xl"
          >
            WHO ARE YOU EXPLORING THIS FOR?
          </h2>

          <div
            role="tablist"
            aria-label="Choose Student or Parent perspective"
            className="inline-flex rounded-full border border-[#E7E7E5] bg-[#FFFFFF] p-1 dark:border-[#292929] dark:bg-[#111111]"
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
                  className={`min-h-[38px] rounded-full px-5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
                    active
                      ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                      : "text-[#686868] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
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
          className="animate-editorial-reveal mt-6 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#E7E7E5] pt-6 dark:border-[#292929] sm:mt-8 sm:grid-cols-2 sm:pt-8"
        >
          {current.points.map((pt) => (
            <div key={pt.title}>
              <h3 className="font-display text-sm font-semibold">{pt.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                {pt.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
