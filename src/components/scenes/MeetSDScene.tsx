"use client";

import { siteConfig } from "@/config/site";

export function MeetSDScene() {
  return (
    <section
      id="meet-sd"
      className="border-t border-black/[0.08] bg-[#FFFFFF] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Clean Monochrome Studio Emblem + Classroom Study Photos */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F5F5] dark:border-white/[0.1] dark:bg-[#141414]">
              <div className="flex aspect-[4/3] flex-col items-center justify-center p-8 text-center sm:aspect-[4/4]">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-black/[0.16] font-display text-3xl font-semibold tracking-wider dark:border-white/[0.22]">
                  SD
                </div>
                <p className="mt-5 font-display text-lg font-semibold tracking-tight">
                  {siteConfig.brand.name}
                </p>
                <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989D]">
                  {siteConfig.teacher.title} &bull; {siteConfig.contact.shortLocation}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl border border-black/[0.08] dark:border-white/[0.08]">
                <img
                  src="/assets/images/classroom/math-study-mobile.webp"
                  alt="Student studying mathematics"
                  className="aspect-[3/2] w-full object-cover grayscale"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-black/[0.08] dark:border-white/[0.08]">
                <img
                  src="/assets/images/classroom/lecture-hall.webp"
                  alt="Mathematics classroom session"
                  className="aspect-[3/2] w-full object-cover grayscale"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Typography & Clean Aligned Educator Profile */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
              03 / Meet SD
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-5xl">
              {siteConfig.teacher.headline}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D] sm:text-lg">
              {siteConfig.teacher.intro}
            </p>

            {/* Philosophy Columns */}
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {siteConfig.teacher.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-black/[0.12] pt-4 dark:border-white/[0.14]"
                >
                  <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean, Well-Aligned Overview Table */}
            <div className="mt-12 rounded-2xl border border-black/[0.08] bg-[#F5F5F5] p-6 dark:border-white/[0.1] dark:bg-[#141414]">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
                Teaching Overview
              </p>
              <dl className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {siteConfig.teacher.profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[175px_1fr] sm:items-baseline sm:gap-6"
                  >
                    <dt className="text-xs font-medium text-[#6E6E73] dark:text-[#98989D]">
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
