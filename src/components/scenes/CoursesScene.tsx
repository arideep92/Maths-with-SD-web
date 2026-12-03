"use client";

import { courses, courseCategories, type CourseItem } from "@/data/courses";

function CourseGroup({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: CourseItem[];
}) {
  return (
    <div className="mt-14 first:mt-10">
      <div className="flex flex-col justify-between gap-3 border-b border-black/[0.14] pb-5 dark:border-white/[0.16] md:flex-row md:items-end">
        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h3>
        <p className="max-w-xl text-sm leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
          {subtitle}
        </p>
      </div>

      <div className="divide-y divide-black/[0.08] dark:divide-white/[0.1]">
        {items.map((course) => (
          <article
            key={course.id}
            className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6E6E73] dark:text-[#98989D]">
                <span className="font-medium uppercase tracking-wider">{course.board}</span>
                <span>&bull;</span>
                <span>{course.classes}</span>
                {course.isPrimaryFocus && (
                  <span className="rounded-full border border-black/[0.15] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#111111] dark:border-white/[0.2] dark:text-[#F5F5F5]">
                    Primary Focus
                  </span>
                )}
              </div>

              <h4 className="mt-2 font-display text-xl font-semibold tracking-tight">
                {course.title}
              </h4>

              {course.availabilityNote && (
                <p className="mt-1.5 text-xs text-[#6E6E73] dark:text-[#98989D]">
                  {course.availabilityNote}
                </p>
              )}
            </div>

            <div className="lg:col-span-5">
              <ul className="space-y-1.5 text-sm leading-relaxed text-[#111111]/85 dark:text-[#F5F5F5]/85">
                {course.syllabusFocus.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6E6E73] dark:bg-[#98989D]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                {course.differentiation}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CoursesScene() {
  const schoolMeta = courseCategories.find((c) => c.id === "school")!;
  const competitiveMeta = courseCategories.find((c) => c.id === "competitive")!;

  const schoolCourses = courses.filter((c) => c.category === "school");
  const competitiveCourses = courses.filter((c) => c.category === "competitive");

  return (
    <section
      id="courses"
      className="border-t border-black/[0.08] bg-[#F5F5F5] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#141414] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
            04 &mdash; Courses
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            Structured by Board and Exam.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
            ICSE and ISC Mathematics form the core focus, alongside dedicated pathways for CBSE,
            WBBSE, WBCHSE, WBJEE, and JEE. Every board follows its own syllabus and marking
            structure.
          </p>
        </div>

        <CourseGroup
          title={schoolMeta.label}
          subtitle={schoolMeta.subtitle}
          items={schoolCourses}
        />

        <CourseGroup
          title={competitiveMeta.label}
          subtitle={competitiveMeta.subtitle}
          items={competitiveCourses}
        />
      </div>
    </section>
  );
}
