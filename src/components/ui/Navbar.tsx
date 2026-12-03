"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { ThemeMode } from "@/hooks/useTheme";

const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "meet-sd", label: "Meet SD", href: "#meet-sd" },
  { id: "mathematics", label: "Mathematics", href: "#mathematics" },
  { id: "approach", label: "Approach", href: "#approach" },
  { id: "courses", label: "Courses", href: "#courses" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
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
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (progressRef.current) {
        const docH = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        const pct = Math.min(100, Math.max(0, (y / docH) * 100));
        progressRef.current.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
      }
    };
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
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.4] }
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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mq.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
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
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#171717]/40 transition-transform duration-75 dark:bg-[#F5F5F5]/40"
        />

        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-3.5 min-[360px]:px-4 sm:h-16 sm:px-6">
          <a
            href="#hero"
            className="rounded-md font-display text-[12px] font-semibold tracking-[0.1em] text-[#171717] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] min-[360px]:text-[13px] min-[360px]:tracking-[0.12em] sm:text-sm"
          >
            Maths with SD
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`${item.id === "hero" ? "hidden" : ""} relative py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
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

          <div className="flex items-center gap-1.5 min-[360px]:gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[#E2E2DF] bg-[#F0F0EE] px-2.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#E7E7E4] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] dark:hover:bg-[#222222] dark:focus-visible:outline-[#F5F5F5] sm:px-3"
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E2DF] bg-[#F0F0EE] text-[#171717] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#2A2A2A] dark:bg-[#171717] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Mobile Drawer Navigation */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-14 z-40 border-b border-[#E2E2DF] bg-[#FAFAF8]/98 px-4 backdrop-blur-2xl transition-all duration-200 ease-out dark:border-[#2A2A2A] dark:bg-[#080808]/98 md:hidden ${
          open
            ? "pointer-events-auto translate-y-0 py-2 opacity-100"
            : "pointer-events-none -translate-y-2 h-0 overflow-hidden border-b-0 py-0 opacity-0"
        }`}
      >
        <nav
          className="divide-y divide-[#E2E2DF] dark:divide-[#2A2A2A]"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex min-h-[46px] items-center justify-between py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#171717] dark:text-[#F5F5F5]"
                    : "text-[#666666] dark:text-[#A1A1A1]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#171717] dark:bg-[#F5F5F5]"
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
