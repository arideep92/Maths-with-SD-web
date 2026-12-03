"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MathFormula } from "@/components/ui/MathFormula";

export function ClosingScene() {
  return (
    <footer className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#292929] dark:bg-[#111111] dark:text-[#F5F5F5] sm:py-20">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#686868] dark:text-[#A1A1A1]">
          {siteConfig.brand.name}
        </p>

        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          THINK. EXPLORE. SOLVE.
        </h2>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
          {siteConfig.brand.storyLine}
        </p>

        <div className="mt-5 text-sm text-[#686868] dark:text-[#A1A1A1]">
          <MathFormula latex="\forall\, \varepsilon > 0,\ \exists\, \delta > 0" />
        </div>

        <nav
          aria-label="Footer Navigation"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#686868] dark:text-[#A1A1A1]"
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-1 hover:text-[#171717] dark:hover:text-[#F5F5F5]"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            Top
          </a>
          <a href="#discover" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Discover
          </a>
          <a href="#understand" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Understand
          </a>
          <a href="#meet-sd" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Meet SD
          </a>
          <a href="#courses" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Courses
          </a>
          <a href="#faq" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            FAQ
          </a>
          <a href="#admissions" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Admissions
          </a>
        </nav>

        <p className="mt-6 text-[11px] text-[#686868] dark:text-[#A1A1A1]">
          &copy; 2026 {siteConfig.brand.name}. ICSE, ISC, CBSE, WBBSE, WBCHSE, WBJEE &amp; JEE.
        </p>
      </div>
    </footer>
  );
}
