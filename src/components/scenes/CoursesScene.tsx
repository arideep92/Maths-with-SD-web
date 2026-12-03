"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { courses, type CourseCategory, type CourseItem } from "@/data/courses";

const CATEGORY_TABS: { id: CourseCategory; label: string }[] = [
  { id: "school", label: "School Mathematics" },
  { id: "competitive", label: "Competitive Examinations" },
];

export function CoursesScene() {
  const [categoryFilter, setCategoryFilter] = useState<"all" | CourseCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(courses[0].id);

  const visibleCourses =
    categoryFilter === "all"
      ? courses
      : courses.filter((c) => c.category === categoryFilter);

  const activeCourse: CourseItem =
    visibleCourses.find((c) => c.id === selectedId) ?? visibleCourses[0];

  const schoolCourses = visibleCourses.filter((c) => c.category === "school");
  const competitiveCourses = visibleCourses.filter((c) => c.category === "competitive");

  const courseWhatsappHref = buildWhatsAppUrl(
    `Hello SD Sir, I would like to enquire about ${activeCourse.title} at Maths with SD.`
  );

  const handleCategorySwitch = (nextCat: "all" | CourseCategory) => {
    setCategoryFilter(nextCat);
    const matching =
      nextCat === "all" ? courses : courses.filter((c) => c.category === nextCat);
    if (matching[0] && !matching.some((m) => m.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  return (
    <section
      id="courses"
      className="border-t border-black/[0.10] bg-[#FFFFFF] py-24 text-[#111111] dark:border-white/[0.12] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#777777] dark:text-[#929292]">
              04 / Courses
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
              Explore Classes by Board and Exam.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#777777] dark:text-[#929292]">
              ICSE and ISC are examinations under CISCE, taught separately from CBSE, WBBSE,
              WBCHSE, and competitive entrance papers.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter courses by category"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-black/[0.10] bg-[#F5F5F7] p-1 dark:border-white/[0.12] dark:bg-[#141414]"
          >
            <button
              type="button"
              onClick={() => handleCategorySwitch("all")}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === "all"
                  ? "bg-[#111111] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#050505]"
                  : "text-[#777777] hover:text-[#111111] dark:text-[#929292] dark:hover:text-[#F5F5F5]"
              }`}
            >
              All Tracks
            </button>
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategorySwitch(tab.id)}
                className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === tab.id
                    ? "bg-[#111111] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#050505]"
                    : "text-[#777777] hover:text-[#111111] dark:text-[#929292] dark:hover:text-[#F5F5F5]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Dropdown Selector (< md) */}
        <div className="mt-10 md:hidden">
          <label
            htmlFor="course-mobile-select"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#777777] dark:text-[#929292]"
          >
            Select Class or Track
          </label>
          <div className="relative">
            <select
              id="course-mobile-select"
              value={activeCourse.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-black/[0.10] bg-[#F5F5F7] px-4 py-3.5 pr-10 font-display text-sm font-medium text-[#111111] outline-none focus-visible:outline-2 focus-visible:outline-[#111111] dark:border-white/[0.12] dark:bg-[#1C1C1E] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
            >
              {schoolCourses.length > 0 && (
                <optgroup label="School Mathematics">
                  {schoolCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortLabel} {c.isPrimaryFocus ? "(Primary Focus)" : ""}
                    </option>
                  ))}
                </optgroup>
              )}
              {competitiveCourses.length > 0 && (
                <optgroup label="Competitive Examinations">
                  {competitiveCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortLabel}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#777777] dark:text-[#929292]"
            />
          </div>
        </div>

        {/* Side Selector (md+) + Detail Panel */}
        <div className="mt-6 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:items-start lg:gap-12">
          {/* Left Side Selector List (Desktop/Tablet) */}
          <div role="tablist" aria-label="Course Tracks" className="hidden md:col-span-5 md:block">
            {schoolCourses.length > 0 && (
              <>
                <p className="mb-2.5 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
                  School Mathematics
                </p>
                <div className="space-y-1">
                  {schoolCourses.map((course) => {
                    const active = course.id === activeCourse.id;
                    return (
                      <button
                        key={course.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(course.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5] ${
                          active
                            ? "bg-[#111111] text-[#FFFFFF] shadow-sm dark:bg-[#F5F5F5] dark:text-[#050505]"
                            : "text-[#777777] hover:bg-black/[0.04] hover:text-[#111111] dark:text-[#929292] dark:hover:bg-white/[0.05] dark:hover:text-[#F5F5F5]"
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-semibold">{course.shortLabel}</p>
                          <p
                            className={`text-[11px] ${
                              active
                                ? "text-white/75 dark:text-black/70"
                                : "text-[#777777] dark:text-[#929292]"
                            }`}
                          >
                            {course.board}
                          </p>
                        </div>
                        {course.isPrimaryFocus && (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                              active
                                ? "border-white/25 text-white dark:border-black/25 dark:text-[#050505]"
                                : "border-black/[0.12] dark:border-white/[0.14]"
                            }`}
                          >
                            Primary
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {competitiveCourses.length > 0 && (
              <>
                <p
                  className={`${
                    schoolCourses.length > 0 ? "mt-7" : ""
                  } mb-2.5 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]`}
                >
                  Competitive Examinations
                </p>
                <div className="space-y-1">
                  {competitiveCourses.map((course) => {
                    const active = course.id === activeCourse.id;
                    return (
                      <button
                        key={course.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(course.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5] ${
                          active
                            ? "bg-[#111111] text-[#FFFFFF] shadow-sm dark:bg-[#F5F5F5] dark:text-[#050505]"
                            : "text-[#777777] hover:bg-black/[0.04] hover:text-[#111111] dark:text-[#929292] dark:hover:bg-white/[0.05] dark:hover:text-[#F5F5F5]"
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-semibold">{course.shortLabel}</p>
                          <p
                            className={`text-[11px] ${
                              active
                                ? "text-white/75 dark:text-black/70"
                                : "text-[#777777] dark:text-[#929292]"
                            }`}
                          >
                            {course.classes}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] ${
                            active
                              ? "text-white/80 dark:text-black/75"
                              : "text-[#777777] dark:text-[#929292]"
                          }`}
                        >
                          {course.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Right Detail Panel */}
          <div
            key={activeCourse.id}
            role="tabpanel"
            aria-label={activeCourse.title}
            className="animate-editorial-reveal rounded-2xl border border-black/[0.10] bg-[#F5F5F7] p-6 dark:border-white/[0.12] dark:bg-[#141414] sm:p-10 md:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#777777] dark:text-[#929292]">
              <span className="font-medium uppercase tracking-wider">{activeCourse.board}</span>
              <span>&bull;</span>
              <span>{activeCourse.classes}</span>
              <span>&bull;</span>
              <span>{activeCourse.badge}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {activeCourse.title}
            </h3>

            {activeCourse.availabilityNote && (
              <p className="mt-2 text-xs font-medium text-[#777777] dark:text-[#929292]">
                {activeCourse.availabilityNote}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#777777] dark:text-[#929292] sm:text-base">
              {activeCourse.summary}
            </p>

            <div className="mt-8 border-t border-black/[0.10] pt-6 dark:border-white/[0.12]">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
                Core Syllabus Areas
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#111111] dark:text-[#F5F5F5]">
                {activeCourse.syllabusFocus.map((topic) => (
                  <li key={topic} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#777777] dark:bg-[#929292]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-black/[0.10] pt-6 dark:border-white/[0.12]">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
                Syllabus Distinction
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#777777] dark:text-[#929292]">
                {activeCourse.differentiation}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-black/[0.10] pt-6 dark:border-white/[0.12]">
              <a
                href={courseWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-xs font-medium text-[#FFFFFF] transition-all hover:opacity-85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#F5F5F5] dark:text-[#050505] dark:focus-visible:outline-[#F5F5F5]"
              >
                <span>Enquire for {activeCourse.shortLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
