"use client";

import { siteConfig } from "@/config/site";

export function MeetSDScene() {
  return (
    <section
      id="meet-sd"
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#292929] dark:bg-[#111111] dark:text-[#F5F5F5] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Compact on mobile, full studio card on desktop */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] p-4 dark:border-[#292929] dark:bg-[#080808] lg:flex-col lg:justify-center lg:p-8 lg:text-center lg:aspect-square">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#E7E7E5] font-display text-xl font-semibold tracking-wider dark:border-[#292929] lg:h-24 lg:w-24 lg:text-3xl">
                SD
              </div>
              <div className="lg:mt-4">
                <p className="font-display text-base font-semibold tracking-tight lg:text-lg">
                  {siteConfig.brand.name}
                </p>
                <p className="mt-0.5 text-xs text-[#686868] dark:text-[#A1A1A1]">
                  {siteConfig.teacher.title} &bull; {siteConfig.contact.shortLocation}
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 lg:mt-4 lg:gap-4">
              <div className="group overflow-hidden rounded-xl border border-[#E7E7E5] dark:border-[#292929]">
                <img
                  src="/assets/images/classroom/math-study-mobile.webp"
                  alt="Student studying mathematics"
                  className="aspect-[16/10] w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-[3/2]"
                  loading="lazy"
                />
              </div>
              <div className="group overflow-hidden rounded-xl border border-[#E7E7E5] dark:border-[#292929]">
                <img
                  src="/assets/images/classroom/lecture-hall.webp"
                  alt="Mathematics classroom session"
                  className="aspect-[16/10] w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-[3/2]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#686868] dark:text-[#A1A1A1]">
              03 / Meet SD
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] sm:mt-3 sm:text-5xl">
              {siteConfig.teacher.headline}
            </h2>
            <p className="mt-3 max-w-2xl font-display text-base font-medium leading-snug text-[#171717] dark:text-[#F5F5F5] sm:mt-4 sm:text-xl">
              &ldquo;{siteConfig.teacher.supportingLine}&rdquo;
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#686868] dark:text-[#A1A1A1] sm:text-base">
              {siteConfig.teacher.intro}
            </p>

            {/* Three Concise Teaching Principles */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
              {siteConfig.teacher.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[#E7E7E5] pt-3 dark:border-[#292929]"
                >
                  <h3 className="font-display text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Aligned Overview */}
            <div className="mt-8 rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] p-5 dark:border-[#292929] dark:bg-[#080808] sm:p-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#686868] dark:text-[#A1A1A1]">
                Teaching Overview
              </p>
              <dl className="divide-y divide-[#E7E7E5] dark:divide-[#292929]">
                {siteConfig.teacher.profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-0.5 py-2.5 first:pt-1 last:pb-1 sm:grid-cols-[165px_1fr] sm:items-baseline sm:gap-6 sm:py-3"
                  >
                    <dt className="text-xs font-medium text-[#686868] dark:text-[#A1A1A1]">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#171717] dark:text-[#F5F5F5]">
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
