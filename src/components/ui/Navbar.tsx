"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { ThemeMode } from "@/hooks/useTheme";

const NAV_ITEMS = [
  { id: "discover", label: "Discover", href: "#discover" },
  { id: "understand", label: "Understand", href: "#understand" },
  { id: "meet-sd", label: "Meet SD", href: "#meet-sd" },
  { id: "courses", label: "Courses", href: "#courses" },
  { id: "admissions", label: "Admissions", href: "#admissions" },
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.4] }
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
            ? "border-b border-black/[0.10] bg-white/90 backdrop-blur-xl dark:border-white/[0.12] dark:bg-[#050505]/90"
            : "bg-white/70 backdrop-blur-md dark:bg-[#050505]/65"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="rounded-md font-display text-sm font-semibold tracking-[0.14em] text-[#111111] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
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
                  className={`relative py-1 text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5] ${
                    isActive
                      ? "text-[#111111] dark:text-[#F5F5F5]"
                      : "text-[#777777] hover:text-[#111111] dark:text-[#929292] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-center bg-[#111111] transition-transform duration-200 dark:bg-[#F5F5F5] ${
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
              aria-label={isDark ? "Switch to light appearance" : "Switch to dark appearance"}
              title={isDark ? "Light appearance" : "Dark appearance"}
              className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-black/[0.10] bg-[#F5F5F7] px-3 text-xs font-medium text-[#111111] transition-all duration-200 hover:bg-black/[0.06] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.12] dark:bg-[#1C1C1E] dark:text-[#F5F5F5] dark:hover:bg-white/[0.10] dark:focus-visible:outline-[#F5F5F5]"
            >
              {mounted ? (
                isDark ? (
                  <>
                    <Sun
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Light</span>
                  </>
                ) : (
                  <>
                    <Moon
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-12"
                      aria-hidden="true"
                    />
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.10] bg-[#F5F5F7] text-[#111111] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.12] dark:bg-[#1C1C1E] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 z-40 border-b border-black/[0.10] bg-white/95 px-4 pb-5 pt-2 backdrop-blur-2xl dark:border-white/[0.12] dark:bg-[#050505]/95 md:hidden"
        >
          <nav
            className="divide-y divide-black/[0.08] dark:divide-white/[0.10]"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-3.5 font-display text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#111111] dark:text-[#F5F5F5]"
                      : "text-[#777777] hover:text-[#111111] dark:text-[#929292] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111111] dark:bg-[#F5F5F5]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
