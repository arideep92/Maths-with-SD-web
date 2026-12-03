"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MathFormula } from "@/components/ui/MathFormula";

export function ClosingScene() {
  return (
    <footer className="border-t border-black/[0.10] bg-[#FFFFFF] py-20 text-[#111111] dark:border-white/[0.12] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#777777] dark:text-[#929292]">
          {siteConfig.brand.name}
        </p>

        <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
          THINK. EXPLORE. SOLVE.
        </h2>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#777777] dark:text-[#929292] sm:text-base">
          {siteConfig.brand.storyLine} {siteConfig.brand.tagline}
        </p>

        <div className="mt-8 text-sm text-[#777777] dark:text-[#929292]">
          <MathFormula latex="\forall\, \varepsilon > 0,\ \exists\, \delta > 0" />
        </div>

        <nav
          aria-label="Footer Navigation"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#777777] dark:text-[#929292]"
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-1 hover:text-[#111111] dark:hover:text-[#F5F5F5]"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            Top
          </a>
          <a href="#discover" className="hover:text-[#111111] dark:hover:text-[#F5F5F5]">
            Discover
          </a>
          <a href="#understand" className="hover:text-[#111111] dark:hover:text-[#F5F5F5]">
            Understand
          </a>
          <a href="#meet-sd" className="hover:text-[#111111] dark:hover:text-[#F5F5F5]">
            Meet SD
          </a>
          <a href="#courses" className="hover:text-[#111111] dark:hover:text-[#F5F5F5]">
            Courses
          </a>
          <a href="#faq" className="hover:text-[#111111] dark:hover:text-[#F5F5F5]">
            FAQ
          </a>
          <a href="#admissions" className="hover:text-[#111111] dark:hover:text-[#F5F5F5]">
            Admissions
          </a>
        </nav>

        <p className="mt-8 text-[11px] text-[#777777] dark:text-[#929292]">
          &copy; 2026 {siteConfig.brand.name}. ICSE, ISC, CBSE, WBBSE, WBCHSE, WBJEE &amp; JEE
          Mathematics.
        </p>
      </div>
    </footer>
  );
}
