"use client";

import { siteConfig } from "@/config/site";
import { MathGlyph } from "@/components/ui/MathGlyph";

export function ClosingScene() {
  return (
    <footer className="border-t border-[#E2E2DF] bg-[#F0F0EE] py-10 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] sm:py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-3.5 text-center min-[360px]:px-4 sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-3">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.14em] uppercase">
              {siteConfig.brand.name}
            </p>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#A1A1A1]">
              &copy; 2026 {siteConfig.brand.name}. {siteConfig.brand.tagline}
            </p>
          </div>
          <MathGlyph variant="orbit" className="h-10 w-10 text-[#777777] dark:text-[#A1A1A1]" />
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#666666] dark:text-[#A1A1A1] sm:gap-x-5"
        >
          <a href="#meet-sd" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Meet SD
          </a>
          <a href="#mathematics" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Mathematics
          </a>
          <a href="#approach" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Approach
          </a>
          <a href="#courses" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Courses
          </a>
          <a href="#reviews" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Reviews
          </a>
          <a href="#contact" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
