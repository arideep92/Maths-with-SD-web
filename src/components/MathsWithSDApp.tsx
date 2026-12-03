"use client";

import { useAdaptiveQuality } from "@/hooks/useAdaptiveQuality";
import { useTheme } from "@/hooks/useTheme";
import { Navbar } from "@/components/ui/Navbar";
import { HeroScene } from "@/components/scenes/HeroScene";
import { DiscoverScene } from "@/components/scenes/DiscoverScene";
import { UnderstandScene } from "@/components/scenes/UnderstandScene";
import { MeetSDScene } from "@/components/scenes/MeetSDScene";
import { CoursesScene } from "@/components/scenes/CoursesScene";
import { AdmissionsScene } from "@/components/scenes/AdmissionsScene";
import { ClosingScene } from "@/components/scenes/ClosingScene";

export function MathsWithSDApp() {
  const quality = useAdaptiveQuality();
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FFFFFF] text-[#111111] dark:bg-[#050505] dark:text-[#F5F5F5]">
      <Navbar theme={theme} mounted={mounted} onToggleTheme={toggleTheme} />

      <main>
        <HeroScene quality={quality} theme={theme} />
        <DiscoverScene quality={quality} theme={theme} />
        <UnderstandScene quality={quality} />
        <MeetSDScene quality={quality} />
        <CoursesScene />
        <AdmissionsScene />
      </main>

      <ClosingScene />
    </div>
  );
}
