"use client";

import { useRef } from "react";

interface DepthCardProps {
  children: React.ReactNode;
  className?: string;
  reducedMotion?: boolean;
  tiltStrength?: number;
}

/**
 * Tactile 3D perspective surface with cursor-following radial lighting.
 * Updates transform/spotlight via CSS custom properties without React re-renders.
 */
export function DepthCard({
  children,
  className = "",
  reducedMotion = false,
  tiltStrength = 5,
}: DepthCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * tiltStrength;
    const ry = (px - 0.5) * tiltStrength;

    cardRef.current.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--rx", "0deg");
    cardRef.current.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`depth-card group relative overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#F0F0EE] shadow-[0_14px_38px_-20px_rgba(0,0,0,0.12)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-[#C9C9C4] hover:shadow-[0_22px_48px_-20px_rgba(0,0,0,0.18)] dark:border-[#292929] dark:bg-[#111111] dark:shadow-[0_18px_48px_-24px_rgba(0,0,0,0.85)] dark:hover:border-[#383838] dark:hover:shadow-[0_26px_54px_-22px_rgba(0,0,0,0.95)] ${className}`}
    >
      {/* Subtle Cursor-Following Monochrome Specular Sheen */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="depth-spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-20">{children}</div>
    </div>
  );
}
