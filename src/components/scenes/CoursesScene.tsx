"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { courses, type CourseItem } from "@/data/courses";

export function CoursesScene() {
  const [selectedId, setSelectedId] = useState<string>(courses[0].id);

  const activeCourse: CourseItem =
    courses.find((c) => c.id === selectedId) ?? courses[0];

  const schoolCourses = courses.filter((c) => c.category === "school");
  const competitiveCourses = courses.filter((c) => c.category === "competitive");

  const courseWhatsappHref = buildWhatsAppUrl(
    `Hello SD Sir, I would like to enquire about ${activeCourse.title} at Maths with SD.`
  );

  return (
    <section
      id="courses"
      className="border-t border-black/[0.08] bg-[#F5F5F5] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#141414] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
            04 / Courses
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            Explore Classes by Board and Exam.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
            ICSE and ISC Mathematics are the core focus, alongside separate tracks for CBSE, WBBSE,
            WBCHSE, WBJEE, and JEE. Select a class to view its syllabus scope.
          </p>
        </div>

        {/* Mobile Dropdown Selector (< md) */}
        <div className="mt-10 md:hidden">
          <label
            htmlFor="course-mobile-select"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#98989D]"
          >
            Select Class or Track
          </label>
          <div className="relative">
            <select
              id="course-mobile-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-black/[0.14] bg-[#FFFFFF] px-4 py-3.5 pr-10 font-display text-sm font-medium text-[#111111] outline-none focus-visible:outline-2 focus-visible:outline-[#111111] dark:border-white/[0.16] dark:bg-[#050505] dark:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
            >
              <optgroup label="School Boards">
                {schoolCourses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortLabel} {c.isPrimaryFocus ? "(Primary Focus)" : ""}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Competitive Examinations">
                {competitiveCourses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortLabel}
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6E6E73] dark:text-[#98989D]"
            />
          </div>
        </div>

        {/* Side Selector (md+) + Detail Panel */}
        <div className="mt-6 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:items-start lg:gap-12">
          {/* Left Side Selector List (Desktop/Tablet) */}
          <div
            role="tablist"
            aria-label="Course Tracks"
            className="hidden md:col-span-5 md:block"
          >
            <p className="mb-2.5 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
              School Boards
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
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5] ${
                      active
                        ? "bg-[#FFFFFF] text-[#111111] shadow-sm ring-1 ring-black/[0.08] dark:bg-[#050505] dark:text-[#F5F5F5] dark:ring-white/[0.14]"
                        : "text-[#6E6E73] hover:bg-black/[0.04] hover:text-[#111111] dark:text-[#98989D] dark:hover:bg-white/[0.04] dark:hover:text-[#F5F5F5]"
                    }`}
                  >
                    <div>
                      <p className="font-display text-sm font-semibold">{course.shortLabel}</p>
                      <p className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                        {course.board}
                      </p>
                    </div>
                    {course.isPrimaryFocus && (
                      <span className="rounded-full border border-black/[0.14] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider dark:border-white/[0.18]">
                        Primary
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-7 mb-2.5 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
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
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5] ${
                      active
                        ? "bg-[#FFFFFF] text-[#111111] shadow-sm ring-1 ring-black/[0.08] dark:bg-[#050505] dark:text-[#F5F5F5] dark:ring-white/[0.14]"
                        : "text-[#6E6E73] hover:bg-black/[0.04] hover:text-[#111111] dark:text-[#98989D] dark:hover:bg-white/[0.04] dark:hover:text-[#F5F5F5]"
                    }`}
                  >
                    <div>
                      <p className="font-display text-sm font-semibold">{course.shortLabel}</p>
                      <p className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                        {course.classes}
                      </p>
                    </div>
                    <span className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                      {course.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detail Panel */}
          <div
            role="tabpanel"
            aria-label={activeCourse.title}
            className="rounded-2xl border border-black/[0.08] bg-[#FFFFFF] p-6 dark:border-white/[0.1] dark:bg-[#050505] sm:p-10 md:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6E6E73] dark:text-[#98989D]">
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
              <p className="mt-2 text-xs font-medium text-[#6E6E73] dark:text-[#98989D]">
                {activeCourse.availabilityNote}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#6E6E73] dark:text-[#98989D] sm:text-base">
              {activeCourse.summary}
            </p>

            <div className="mt-8 border-t border-black/[0.08] pt-6 dark:border-white/[0.1]">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
                Core Syllabus Areas
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#111111] dark:text-[#F5F5F5]">
                {activeCourse.syllabusFocus.map((topic) => (
                  <li key={topic} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E6E73] dark:bg-[#98989D]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-black/[0.08] pt-6 dark:border-white/[0.1]">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
                Syllabus Distinction
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                {activeCourse.differentiation}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-black/[0.08] pt-6 dark:border-white/[0.1]">
              <a
                href={courseWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-xs font-medium text-[#FFFFFF] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#F5F5F5] dark:text-[#050505] dark:focus-visible:outline-[#F5F5F5]"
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
