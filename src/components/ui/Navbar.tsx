"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { ThemeMode } from "@/hooks/useTheme";

const NAV_ITEMS = [
  { label: "Discover", href: "#discover" },
  { label: "Understand", href: "#understand" },
  { label: "Meet SD", href: "#meet-sd" },
  { label: "Courses", href: "#courses" },
  { label: "Admissions", href: "#admissions" },
];

interface NavbarProps {
  theme: ThemeMode;
  mounted: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ theme, mounted, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const isDark = theme === "dark";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "border-b border-black/[0.08] bg-white/85 backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#050505]/85"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="rounded-md font-display text-sm font-semibold tracking-[0.14em] text-[#111111] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
          >
            Maths with SD
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md text-xs font-medium tracking-wide text-[#6E6E73] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#98989D] dark:hover:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light appearance" : "Switch to dark appearance"}
              title={isDark ? "Light appearance" : "Dark appearance"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/[0.12] bg-[#F5F5F5] px-3 text-xs font-medium text-[#111111] transition-colors hover:bg-black/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.14] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:bg-white/[0.08] dark:focus-visible:outline-[#F5F5F5]"
            >
              {mounted ? (
                isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Dark</span>
                  </>
                )
              ) : (
                <span className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.12] bg-[#F5F5F5] text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.14] dark:bg-[#141414] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 z-40 border-b border-black/[0.08] bg-white/95 px-4 pb-5 pt-2 backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#050505]/95 md:hidden"
        >
          <nav
            className="divide-y divide-black/[0.07] dark:divide-white/[0.08]"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 font-display text-base font-medium text-[#111111] transition-colors hover:text-[#6E6E73] dark:text-[#F5F5F5] dark:hover:text-[#98989D]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
