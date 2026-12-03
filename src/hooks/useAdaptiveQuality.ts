"use client";

import { useEffect, useState } from "react";

export interface AdaptiveQuality {
  mounted: boolean;
  reducedMotion: boolean;
  saveData: boolean;
  isMobile: boolean;
  dpr: [number, number];
  particleCount: number;
  enableHeavy3D: boolean;
}

export function useAdaptiveQuality(): AdaptiveQuality {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [saveData, setSaveData] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const widthMq = window.matchMedia("(max-width: 767px)");

    const updateMotion = () => setReducedMotion(motionMq.matches);
    const updateWidth = () => setIsMobile(widthMq.matches);

    updateMotion();
    updateWidth();

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) {
      setSaveData(true);
    }

    setMounted(true);

    motionMq.addEventListener("change", updateMotion);
    widthMq.addEventListener("change", updateWidth);

    return () => {
      motionMq.removeEventListener("change", updateMotion);
      widthMq.removeEventListener("change", updateWidth);
    };
  }, []);

  return {
    mounted,
    reducedMotion,
    saveData,
    isMobile,
    dpr: isMobile ? [1, 1.25] : [1, 2],
    particleCount: reducedMotion ? 45 : isMobile ? 90 : 260,
    enableHeavy3D: mounted && !reducedMotion && !saveData,
  };
}
