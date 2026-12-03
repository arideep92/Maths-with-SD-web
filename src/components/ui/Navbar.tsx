"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { ThemeMode } from "@/hooks/useTheme";

const NAV_ITEMS = [
  { id: "meet-sd", label: "Meet SD", href: "#meet-sd" },
  { id: "mathematics", label: "Mathematics", href: "#mathematics" },
  { id: "approach", label: "Approach", href: "#approach" },
  { id: "courses", label: "Courses", href: "#courses" },
  { id: "contact", label: "Contact", href: "#contact" },
];

interface NavbarProps {
  theme: ThemeMode;
  mounted: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ theme, mounted, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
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
            ? "border-b border-[#E2E2DF] bg-[#FAFAF8]/95 backdrop-blur-xl dark:border-[#2A2A2A] dark:bg-[#080808]/95"
            : "bg-[#FAFAF8]/85 backdrop-blur-md dark:bg-[#080808]/80"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <a
            href="#hero"
            className="rounded-md font-display text-[13px] font-semibold tracking-[0.12em] text-[#171717] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] sm:text-sm"
          >
            Maths with SD
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
                    isActive
                      ? "text-[#171717] dark:text-[#F5F5F5]"
                      : "text-[#666666] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-center bg-[#171717] transition-transform duration-200 dark:bg-[#F5F5F5] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E2E2DF] bg-[#F0F0EE] px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#E7E7E4] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] dark:hover:bg-[#222222] dark:focus-visible:outline-[#F5F5F5]"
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
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E2DF] bg-[#F0F0EE] text-[#171717] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 z-40 border-b border-[#E2E2DF] bg-[#FAFAF8]/98 px-4 pb-3 pt-1 backdrop-blur-2xl dark:border-[#2A2A2A] dark:bg-[#080808]/98 md:hidden"
        >
          <nav
            className="divide-y divide-[#E2E2DF] dark:divide-[#2A2A2A]"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-[#171717] dark:text-[#F5F5F5]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
