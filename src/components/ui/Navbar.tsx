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
    const onScroll = () => setScrolled(window.scrollY > 20);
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
            ? "border-b border-[#E7E7E5] bg-[#FAFAF8]/92 backdrop-blur-xl dark:border-[#292929] dark:bg-[#080808]/92"
            : "bg-[#FAFAF8]/78 backdrop-blur-md dark:bg-[#080808]/72"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="rounded-md font-display text-[13px] font-semibold tracking-[0.14em] text-[#171717] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] sm:text-sm"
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
                  className={`relative py-1 text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
                    isActive
                      ? "text-[#171717] dark:text-[#F5F5F5]"
                      : "text-[#686868] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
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
              aria-label={isDark ? "Switch to light appearance" : "Switch to dark appearance"}
              title={isDark ? "Light appearance" : "Dark appearance"}
              className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E7E7E5] bg-[#FFFFFF] px-3 text-xs font-medium text-[#171717] transition-all duration-200 hover:bg-[#F3F3F0] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#292929] dark:bg-[#111111] dark:text-[#F5F5F5] dark:hover:bg-[#1A1A1A] dark:focus-visible:outline-[#F5F5F5]"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E7E5] bg-[#FFFFFF] text-[#171717] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#292929] dark:bg-[#111111] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5] md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 z-40 border-b border-[#E7E7E5] bg-[#FAFAF8]/98 px-4 pb-4 pt-1 backdrop-blur-2xl dark:border-[#292929] dark:bg-[#080808]/98 md:hidden"
        >
          <nav
            className="divide-y divide-[#E7E7E5] dark:divide-[#292929]"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[46px] items-center justify-between py-2.5 font-display text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#171717] dark:text-[#F5F5F5]"
                      : "text-[#686868] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#171717] dark:bg-[#F5F5F5]" />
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
