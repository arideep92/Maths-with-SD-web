"use client";

import { siteConfig } from "@/config/site";

export function ClosingScene() {
  return (
    <footer className="border-t border-[#E2E2DF] bg-[#F0F0EE] py-10 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] sm:py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-display text-xs font-semibold tracking-[0.14em] uppercase">
            {siteConfig.brand.name}
          </p>
          <p className="mt-1 text-xs text-[#666666] dark:text-[#A1A1A1]">
            &copy; 2026 {siteConfig.brand.name}. {siteConfig.brand.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#666666] dark:text-[#A1A1A1]"
        >
          <a href="#approach" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Approach
          </a>
          <a href="#meet-sd" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Meet SD
          </a>
          <a href="#courses" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Courses
          </a>
          <a href="#contact" className="hover:text-[#171717] dark:hover:text-[#F5F5F5]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
