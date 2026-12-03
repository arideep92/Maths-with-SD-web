"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { DepthCard } from "@/components/ui/DepthCard";
import { MathGlyph } from "@/components/ui/MathGlyph";
import { buildWhatsAppUrl } from "@/config/site";
import { courses, type CourseCategory, type CourseItem } from "@/data/courses";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_TABS: { id: CourseCategory; label: string }[] = [
  { id: "school", label: "School Boards" },
  { id: "competitive", label: "Competitive" },
];

export function CoursesScene({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [categoryFilter, setCategoryFilter] = useState<"all" | CourseCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(courses[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);
  const [openMobileCategory, setOpenMobileCategory] = useState<"school" | "competitive" | null>("school");
  const [desktopDetailsOpen, setDesktopDetailsOpen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const blocks = el.querySelectorAll("[data-course-reveal]");
      if (blocks.length > 0) {
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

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
      setDesktopDetailsOpen(false);
    }
  };

  const renderMobileGroup = (label: string, items: CourseItem[]) => {
    if (items.length === 0) return null;
    const category = items[0].category;
    const isOpen = openMobileCategory === category;
    const panelId = `mobile-course-${category}`;
    return (
      <div className="border-b border-[#E2E2DF] first:border-t dark:border-[#2A2A2A]">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setOpenMobileCategory(isOpen ? null : category)}
          className="flex min-h-[58px] w-full items-center justify-between gap-3 text-left"
        >
          <span className="flex items-center gap-3 font-display text-[15px] font-semibold">
            <MathGlyph
              variant={category === "school" ? "polyhedron" : "orbit"}
              className="h-8 w-8 text-[#777777] dark:text-[#A1A1A1]"
            />
            {label}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows] duration-250 ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="divide-y divide-[#E2E2DF] pb-1 dark:divide-[#2A2A2A]">
          {items.map((course) => {
            const isOpen = expandedMobileId === course.id;
            const enquiryHref = buildWhatsAppUrl(
              `Hello Soumen Sir, I would like to enquire about ${course.title} (${course.classes}) at Maths with SD.`
            );

            return (
              <div key={course.id} className="py-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-semibold">{course.shortLabel}</h3>
                    <p className="mt-0.5 text-xs text-[#666666] dark:text-[#A1A1A1]">
                      {course.classes}
                      {course.isPrimaryFocus ? " • Primary Focus" : ""}
                      {course.availabilityNote ? ` • ${course.badge}` : ""}
                    </p>
                  </div>

                  <a
                    href={enquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#FAFAF8] transition-opacity hover:opacity-88 active:scale-95 dark:bg-[#F5F5F5] dark:text-[#080808]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-2 text-[13px] leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
                  {course.summary}
                </p>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedMobileId(isOpen ? null : course.id)}
                  className="mt-2 inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#171717] dark:text-[#F5F5F5]"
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
                  <div className="mt-2.5 space-y-1.5 border-l-2 border-[#E2E2DF] pl-3 text-xs leading-relaxed text-[#666666] dark:border-[#2A2A2A] dark:text-[#A1A1A1]">
                    {course.availabilityNote && <p>{course.availabilityNote}</p>}
                    <ul className="space-y-1 text-[#171717] dark:text-[#F5F5F5]">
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
        </div>
      </div>
    );
  };

  const courseWhatsappHref = buildWhatsAppUrl(
    `Hello Soumen Sir, I would like to enquire about ${activeCourse.title} (${activeCourse.classes}) at Maths with SD.`
  );

  return (
    <section
      id="courses"
      ref={sectionRef}
      className="border-t border-[#E2E2DF] bg-[#FAFAF8] py-12 text-[#171717] dark:border-[#2A2A2A] dark:bg-[#080808] dark:text-[#F5F5F5] sm:py-22"
    >
      <div className="mx-auto max-w-5xl px-3.5 min-[360px]:px-4 sm:px-6">
        <div
          data-course-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Courses
            </h2>
            <p className="mt-1.5 text-sm text-[#666666] dark:text-[#A1A1A1]">
              School-board courses and competitive exam tracks are taught separately.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter courses by category"
            className="hidden max-w-full flex-wrap self-start rounded-full border border-[#E2E2DF] bg-[#F0F0EE] p-1 md:inline-flex dark:border-[#2A2A2A] dark:bg-[#171717]"
          >
            <button
              type="button"
              onClick={() => handleCategorySwitch("all")}
              className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium transition-colors min-[360px]:px-3.5 ${
                categoryFilter === "all"
                  ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                  : "text-[#666666] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
              }`}
            >
              All
            </button>
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategorySwitch(tab.id)}
                className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium transition-colors min-[360px]:px-3.5 ${
                  categoryFilter === tab.id
                    ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                    : "text-[#666666] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile: Compact Expandable Rows (< md) */}
        <div data-course-reveal className="mt-6 md:hidden">
          {renderMobileGroup("School Boards", schoolCourses)}
          {renderMobileGroup("Competitive Examinations", competitiveCourses)}
        </div>

        {/* Desktop/Tablet: Side Selector + 3D Depth Detail Panel (md+) */}
        <div
          data-course-reveal
          className="mt-8 hidden md:grid md:grid-cols-12 md:items-start md:gap-10"
        >
          <div role="tablist" aria-label="Course Tracks" className="md:col-span-5">
            {schoolCourses.length > 0 && (
              <>
                <p className="mb-2 flex items-center gap-2 px-3 text-xs font-medium text-[#666666] dark:text-[#A1A1A1]">
                  <MathGlyph variant="polyhedron" className="h-6 w-6 text-[#777777] dark:text-[#A1A1A1]" />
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
                        onClick={() => {
                          setSelectedId(course.id);
                          setDesktopDetailsOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left transition-all duration-150 ${
                          active
                            ? "bg-[#171717] text-[#FAFAF8] shadow-sm dark:bg-[#F5F5F5] dark:text-[#080808]"
                            : "text-[#666666] hover:bg-[#F0F0EE] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:bg-[#171717] dark:hover:text-[#F5F5F5]"
                        }`}
                      >
                        <span className="font-display text-sm font-medium">{course.shortLabel}</span>
                        <span
                          className={`text-xs ${
                            active
                              ? "text-[#FAFAF8]/80 dark:text-[#080808]/75"
                              : "text-[#666666] dark:text-[#A1A1A1]"
                          }`}
                        >
                          {course.classes}
                        </span>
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
                    schoolCourses.length > 0 ? "mt-5" : ""
                  } mb-2 flex items-center gap-2 px-3 text-xs font-medium text-[#666666] dark:text-[#A1A1A1]`}
                >
                  <MathGlyph variant="orbit" className="h-6 w-6 text-[#777777] dark:text-[#A1A1A1]" />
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
                        onClick={() => {
                          setSelectedId(course.id);
                          setDesktopDetailsOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left transition-all duration-150 ${
                          active
                            ? "bg-[#171717] text-[#FAFAF8] shadow-sm dark:bg-[#F5F5F5] dark:text-[#080808]"
                            : "text-[#666666] hover:bg-[#F0F0EE] hover:text-[#171717] dark:text-[#A1A1A1] dark:hover:bg-[#171717] dark:hover:text-[#F5F5F5]"
                        }`}
                      >
                        <span className="font-display text-sm font-medium">{course.shortLabel}</span>
                        <span
                          className={`text-xs ${
                            active
                              ? "text-[#FAFAF8]/80 dark:text-[#080808]/75"
                              : "text-[#666666] dark:text-[#A1A1A1]"
                          }`}
                        >
                          {course.classes}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <div className="md:col-span-7">
            <DepthCard reducedMotion={reducedMotion} tiltStrength={3.5} className="p-7">
              <div role="tabpanel" aria-label={activeCourse.title}>
                <p className="text-xs font-medium text-[#666666] dark:text-[#A1A1A1]">
                  {activeCourse.classes} &bull; {activeCourse.badge}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  {activeCourse.title}
                </h3>

                {activeCourse.availabilityNote && (
                  <p className="mt-1.5 text-xs text-[#666666] dark:text-[#A1A1A1]">
                    {activeCourse.availabilityNote}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1] sm:text-base">
                  {activeCourse.summary}
                </p>

                <div className="mt-5 border-t border-[#E2E2DF] pt-4 dark:border-[#2A2A2A]">
                  <button
                    type="button"
                    aria-expanded={desktopDetailsOpen}
                    onClick={() => setDesktopDetailsOpen((v) => !v)}
                    className="flex w-full items-center justify-between text-xs font-medium text-[#171717] dark:text-[#F5F5F5]"
                  >
                    <span>
                      {desktopDetailsOpen ? "Hide syllabus details" : "View syllabus details"}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${
                        desktopDetailsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {desktopDetailsOpen && (
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#666666] dark:text-[#A1A1A1]">
                      {activeCourse.syllabusFocus.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#666666] dark:bg-[#A1A1A1]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6">
                  <a
                    href={courseWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-medium text-[#FAFAF8] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-92 active:scale-[0.98] dark:bg-[#F5F5F5] dark:text-[#080808]"
                  >
                    <span>Enquire for {activeCourse.shortLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </DepthCard>
          </div>
        </div>
      </div>
    </section>
  );
}
