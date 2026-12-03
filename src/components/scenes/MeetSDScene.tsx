"use client";

import { siteConfig } from "@/config/site";

export function MeetSDScene() {
  return (
    <section
      id="meet-sd"
      className="border-t border-black/[0.10] bg-[#F5F5F7] py-24 text-[#111111] dark:border-white/[0.12] dark:bg-[#141414] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Monochrome Studio Card + Classroom Study Photos */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-black/[0.10] bg-[#FFFFFF] dark:border-white/[0.12] dark:bg-[#1C1C1E]">
              <div className="flex aspect-[4/3] flex-col items-center justify-center p-8 text-center sm:aspect-[4/4]">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-black/[0.15] font-display text-3xl font-semibold tracking-wider dark:border-white/[0.20]">
                  SD
                </div>
                <p className="mt-5 font-display text-lg font-semibold tracking-tight">
                  {siteConfig.brand.name}
                </p>
                <p className="mt-1 text-xs text-[#777777] dark:text-[#929292]">
                  {siteConfig.teacher.title} &bull; {siteConfig.contact.shortLocation}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="group overflow-hidden rounded-xl border border-black/[0.10] dark:border-white/[0.12]">
                <img
                  src="/assets/images/classroom/math-study-mobile.webp"
                  alt="Student studying mathematics"
                  className="aspect-[3/2] w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="group overflow-hidden rounded-xl border border-black/[0.10] dark:border-white/[0.12]">
                <img
                  src="/assets/images/classroom/lecture-hall.webp"
                  alt="Mathematics classroom session"
                  className="aspect-[3/2] w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Typography & Clean Aligned Teaching Overview */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#777777] dark:text-[#929292]">
              03 / Meet SD
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-5xl">
              {siteConfig.teacher.headline}
            </h2>
            <p className="mt-5 max-w-2xl font-display text-lg font-medium leading-snug text-[#111111] dark:text-[#F5F5F5] sm:text-xl">
              &ldquo;{siteConfig.teacher.supportingLine}&rdquo;
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#777777] dark:text-[#929292]">
              {siteConfig.teacher.intro}
            </p>

            {/* Philosophy Columns */}
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {siteConfig.teacher.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-black/[0.10] pt-4 dark:border-white/[0.12]"
                >
                  <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#777777] dark:text-[#929292]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Aligned Overview Table */}
            <div className="mt-12 rounded-2xl border border-black/[0.10] bg-[#FFFFFF] p-6 dark:border-white/[0.12] dark:bg-[#1C1C1E]">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
                Teaching Overview
              </p>
              <dl className="divide-y divide-black/[0.10] dark:divide-white/[0.12]">
                {siteConfig.teacher.profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[175px_1fr] sm:items-baseline sm:gap-6"
                  >
                    <dt className="text-xs font-medium text-[#777777] dark:text-[#929292]">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#111111] dark:text-[#F5F5F5]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
