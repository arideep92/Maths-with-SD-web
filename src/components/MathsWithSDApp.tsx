"use client";

import { HeroScene } from "@/components/scenes/HeroScene";
import { MeetSDScene } from "@/components/scenes/MeetSDScene";
import { MathStoryScene } from "@/components/scenes/MathStoryScene";
import { ApproachScene } from "@/components/scenes/ApproachScene";
import { CoursesScene } from "@/components/scenes/CoursesScene";
import { ReviewsScene } from "@/components/scenes/ReviewsScene";
import { AdmissionsScene } from "@/components/scenes/AdmissionsScene";
import { ClosingScene } from "@/components/scenes/ClosingScene";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollMotion } from "@/components/ui/ScrollMotion";
import { useAdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import { useTheme } from "@/hooks/useTheme";

export function MathsWithSDApp() {
  const quality = useAdaptiveQuality();
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FAFAF8] text-[#171717] dark:bg-[#080808] dark:text-[#F5F5F5]">
      <Navbar theme={theme} mounted={mounted} onToggleTheme={toggleTheme} />
      <ScrollMotion reducedMotion={quality.reducedMotion} />
      <main id="main-content">
        <HeroScene quality={quality} theme={theme} />
        <MeetSDScene reducedMotion={quality.reducedMotion} />
        <MathStoryScene quality={quality} theme={theme} />
        <ApproachScene reducedMotion={quality.reducedMotion} />
        <CoursesScene reducedMotion={quality.reducedMotion} />
        <ReviewsScene reducedMotion={quality.reducedMotion} />
        <AdmissionsScene reducedMotion={quality.reducedMotion} />
      </main>
      <ClosingScene />
    </div>
  );
}
