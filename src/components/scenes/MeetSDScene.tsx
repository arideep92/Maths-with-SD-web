"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";

export function MeetSDScene({ quality }: { quality: AdaptiveQuality }) {
  return (
    <section
      id="meet-sd"
      className="border-t border-black/[0.08] bg-[#FFFFFF] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#050505] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Monochrome Portrait Slot + Study Photography */}
          <motion.div
            initial={quality.reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F5F5] dark:border-white/[0.1] dark:bg-[#141414]">
              <div className="flex aspect-[4/5] flex-col items-center justify-between p-8 text-center">
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#6E6E73] dark:text-[#98989D]">
                  Maths with SD
                </span>

                <div className="flex flex-col items-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-black/[0.15] font-display text-3xl font-semibold tracking-wider dark:border-white/[0.2]">
                    SD
                  </div>
                  <p className="mt-5 font-display text-lg font-medium">
                    {siteConfig.teacher.displayName}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989D]">
                    {siteConfig.teacher.title}
                  </p>
                </div>

                <span className="text-[11px] text-[#6E6E73] dark:text-[#98989D]">
                  Verified Educator Portrait Slot
                </span>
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
                  alt="Interactive mathematics lecture"
                  className="aspect-[3/2] w-full object-cover grayscale"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Typography & Philosophy */}
          <motion.div
            initial={quality.reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
              03 &mdash; Meet SD
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-5xl">
              {siteConfig.teacher.headline}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D] sm:text-lg">
              {siteConfig.teacher.intro}
            </p>

            {/* Editorial Philosophy Pillars (subtle top rules instead of boxed cards) */}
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

            {/* Transparent Profile List */}
            <div className="mt-12 rounded-2xl border border-black/[0.08] bg-[#F5F5F5] p-6 dark:border-white/[0.1] dark:bg-[#141414]">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#98989D]">
                Educator Profile
              </p>
              <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {siteConfig.teacher.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="flex flex-col gap-1 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="text-xs text-[#6E6E73] dark:text-[#98989D]">
                      {cred.label}
                    </span>
                    <span className="text-xs font-medium sm:text-right sm:text-sm">
                      {cred.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
