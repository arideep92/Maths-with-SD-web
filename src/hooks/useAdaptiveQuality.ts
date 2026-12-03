"use client";

import { useEffect, useState } from "react";

export interface AdaptiveQuality {
  reducedMotion: boolean;
  saveData: boolean;
  isMobile: boolean;
  dpr: [number, number];
  particleCount: number;
  enableHeavy3D: boolean;
}

export function useAdaptiveQuality(): AdaptiveQuality {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const checkWidth = () => setIsMobile(window.innerWidth < 768);
    checkWidth();
    window.addEventListener("resize", checkWidth, { passive: true });

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) {
      setSaveData(true);
    }

    return () => {
      mq.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", checkWidth);
    };
  }, []);

  return {
    reducedMotion,
    saveData,
    isMobile,
    dpr: isMobile ? [1, 1.5] : [1, 2],
    particleCount: reducedMotion ? 60 : isMobile ? 160 : 320,
    enableHeavy3D: !reducedMotion && !saveData,
  };
}
