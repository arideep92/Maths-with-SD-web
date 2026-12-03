"use client";

import { useEffect, useState } from "react";

export interface AdaptiveQuality {
  mounted: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  dpr: [number, number];
  particleCount: number;
}

export function useAdaptiveQuality(): AdaptiveQuality {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [lowPower, setLowPower] = useState(true);
  const particleCount = reducedMotion
    ? 24
    : isMobile
      ? lowPower
        ? 18
        : 32
      : lowPower
        ? 32
        : 64;

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const widthMq = window.matchMedia("(max-width: 767px)");

    const updateMotion = () => setReducedMotion(motionMq.matches);
    const updateWidth = () => setIsMobile(widthMq.matches);

    updateMotion();
    updateWidth();

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
      deviceMemory?: number;
    };
    const lowBandwidth =
      nav.connection?.effectiveType === "slow-2g" ||
      nav.connection?.effectiveType === "2g";
    setLowPower(
      Boolean(
        nav.connection?.saveData ||
          lowBandwidth ||
          (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
          (navigator.hardwareConcurrency !== undefined &&
            navigator.hardwareConcurrency <= 4)
      )
    );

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
    isMobile,
    dpr: lowPower ? [1, 1.05] : isMobile ? [1, 1.1] : [1, 1.25],
    particleCount,
  };
}
