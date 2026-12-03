"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { courses, type CourseCategory, type CourseItem } from "@/data/courses";

const CATEGORY_TABS: { id: CourseCategory; label: string }[] = [
  { id: "school", label: "School Boards" },
  { id: "competitive", label: "Competitive" },
];

export function CoursesScene() {
  const [categoryFilter, setCategoryFilter] = useState<"all" | CourseCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(courses[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(courses[0].id);
  const [desktopDetailsOpen, setDesktopDetailsOpen] = useState(true);

  const visibleCourses =
    categoryFilter === "all"
      ? courses
      : courses.filter((c) => c.category === categoryFilter);

  const activeCourse: CourseItem =
    visibleCourses.find((c) => c.id === selectedId) ?? visibleCourses[0];

  const schoolCourses = visibleCourses.filter((c) => c.category === "school");
  const competitiveCourses = visibleCourses.filter((c) => c.category === "competitive");

  const handleCategorySwitch = (nextCat: "all" | CourseCategory) => {
    setCategoryFilter(nextCat);
    const matching =
      nextCat === "all" ? courses : courses.filter((c) => c.category === nextCat);
    if (matching[0] && !matching.some((m) => m.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  const renderMobileGroup = (label: string, items: CourseItem[]) => {
    if (items.length === 0) return null;
    return (
      <div className="mt-6 first:mt-0">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
          {label}
        </p>
        <div className="divide-y divide-[#E7E7E5] border-t border-b border-[#E7E7E5] dark:divide-[#292929] dark:border-[#292929]">
          {items.map((course) => {
            const isOpen = expandedMobileId === course.id;
            const enquiryHref = buildWhatsAppUrl(
              `Hello SD Sir, I would like to enquire about ${course.title} (${course.classes}) at Maths with SD.`
            );

            return (
              <div key={course.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-semibold">{course.shortLabel}</h3>
                      {course.isPrimaryFocus && (
                        <span className="rounded-full border border-[#E7E7E5] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#686868] dark:border-[#292929] dark:text-[#A1A1A1]">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#686868] dark:text-[#A1A1A1]">
                      {course.classes}
                      {course.availabilityNote ? ` • ${course.badge}` : ""}
                    </p>
                  </div>

                  <a
                    href={enquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#171717] px-3.5 py-1.5 text-[11px] font-medium text-[#FAFAF8] transition-opacity active:scale-95 dark:bg-[#F5F5F5] dark:text-[#080808]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                  {course.summary}
                </p>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedMobileId(isOpen ? null : course.id)}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] dark:text-[#F5F5F5]"
                >
                  <span>{isOpen ? "Hide syllabus" : "Syllabus details"}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="animate-editorial-reveal mt-3 space-y-2 border-l-2 border-[#E7E7E5] pl-3 dark:border-[#292929]">
                    {course.availabilityNote && (
                      <p className="text-xs font-medium text-[#686868] dark:text-[#A1A1A1]">
                        {course.availabilityNote}
                      </p>
                    )}
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[#171717] dark:text-[#F5F5F5]">
                      {course.syllabusFocus.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const courseWhatsappHref = buildWhatsAppUrl(
    `Hello SD Sir, I would like to enquire about ${activeCourse.title} (${activeCourse.classes}) at Maths with SD.`
  );

  return (
    <section
      id="courses"
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#292929] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#686868] dark:text-[#A1A1A1]">
              04 / Courses
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] sm:mt-3 sm:text-5xl">
              Explore Classes by Board.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter courses by category"
            className="inline-flex self-start rounded-full border border-[#E7E7E5] bg-[#FFFFFF] p-1 dark:border-[#292929] dark:bg-[#111111]"
          >
            <button
              type="button"
              onClick={() => handleCategorySwitch("all")}
              className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-medium transition-colors sm:px-4 ${
                categoryFilter === "all"
                  ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                  : "text-[#686868] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
              }`}
            >
              All
            </button>
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategorySwitch(tab.id)}
                className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-medium transition-colors sm:px-4 ${
                  categoryFilter === tab.id
                    ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                    : "text-[#686868] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile: Compact Expandable Scannable Rows (< md) */}
        <div className="mt-7 md:hidden">
          {renderMobileGroup("School Mathematics", schoolCourses)}
          {renderMobileGroup("Competitive Examinations", competitiveCourses)}
        </div>

        {/* Desktop/Tablet: Clean Side Selector + Detail Panel (md+) */}
        <div className="mt-10 hidden md:grid md:grid-cols-12 md:items-start md:gap-10 lg:gap-12">
          <div role="tablist" aria-label="Course Tracks" className="md:col-span-5">
            {schoolCourses.length > 0 && (
              <>
                <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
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
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
                          active
                            ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                            : "text-[#686868] hover:bg-[#F3F3F0] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:bg-[#111111] dark:hover:text-[#F5F5F5]"
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-semibold">{course.shortLabel}</p>
                          <p
                            className={`text-[11px] ${
                              active
                                ? "text-[#FAFAF8]/75 dark:text-[#080808]/70"
                                : "text-[#686868] dark:text-[#A1A1A1]"
                            }`}
                          >
                            {course.classes}
                          </p>
                        </div>
                        {course.isPrimaryFocus && (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                              active
                                ? "border-[#FAFAF8]/25 text-[#FAFAF8] dark:border-[#080808]/25 dark:text-[#080808]"
                                : "border-[#E7E7E5] dark:border-[#292929]"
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
                    schoolCourses.length > 0 ? "mt-6" : ""
                  } mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]`}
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
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:focus-visible:outline-[#F5F5F5] ${
                          active
                            ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                            : "text-[#686868] hover:bg-[#F3F3F0] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:bg-[#111111] dark:hover:text-[#F5F5F5]"
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-semibold">{course.shortLabel}</p>
                          <p
                            className={`text-[11px] ${
                              active
                                ? "text-[#FAFAF8]/75 dark:text-[#080808]/70"
                                : "text-[#686868] dark:text-[#A1A1A1]"
                            }`}
                          >
                            {course.classes}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] ${
                            active
                              ? "text-[#FAFAF8]/80 dark:text-[#080808]/75"
                              : "text-[#686868] dark:text-[#A1A1A1]"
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

          <div
            key={activeCourse.id}
            role="tabpanel"
            aria-label={activeCourse.title}
            className="animate-editorial-reveal rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] p-8 dark:border-[#292929] dark:bg-[#111111] lg:p-10 md:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#686868] dark:text-[#A1A1A1]">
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
              <p className="mt-2 text-xs font-medium text-[#686868] dark:text-[#A1A1A1]">
                {activeCourse.availabilityNote}
              </p>
            )}

            <p className="mt-3 text-base leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
              {activeCourse.summary}
            </p>

            <div className="mt-6 border-t border-[#E7E7E5] pt-5 dark:border-[#292929]">
              <button
                type="button"
                aria-expanded={desktopDetailsOpen}
                onClick={() => setDesktopDetailsOpen((v) => !v)}
                className="flex w-full items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#686868] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
              >
                <span>Syllabus &amp; Focus</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopDetailsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {desktopDetailsOpen && (
                <div className="mt-4 space-y-4">
                  <ul className="space-y-2 text-sm leading-relaxed text-[#171717] dark:text-[#F5F5F5]">
                    {activeCourse.syllabusFocus.map((topic) => (
                      <li key={topic} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#686868] dark:bg-[#A1A1A1]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                    {activeCourse.differentiation}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#E7E7E5] pt-6 dark:border-[#292929]">
              <a
                href={courseWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-medium text-[#FAFAF8] transition-all hover:opacity-88 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5]"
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
