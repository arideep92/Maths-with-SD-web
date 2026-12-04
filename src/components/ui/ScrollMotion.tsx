"use client";

import { useEffect, useRef } from "react";
import { MathGlyph } from "@/components/ui/MathGlyph";

const SHARDS = [
  { x: -74, y: -72, rx: -110, ry: 145, clip: "polygon(0 0, 100% 8%, 62% 100%)" },
  { x: 70, y: -66, rx: 130, ry: -105, clip: "polygon(12% 0, 100% 0, 82% 100%)" },
  { x: -82, y: 10, rx: 95, ry: 155, clip: "polygon(0 8%, 100% 0, 74% 100%)" },
  { x: 82, y: 14, rx: -145, ry: 115, clip: "polygon(18% 0, 100% 16%, 70% 100%)" },
  { x: -62, y: 78, rx: 120, ry: -130, clip: "polygon(0 0, 92% 10%, 100% 100%)" },
  { x: 64, y: 78, rx: -100, ry: -145, clip: "polygon(8% 0, 100% 0, 76% 100%)" },
];

function Shards() {
  return (
    <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
      {SHARDS.map((shard, index) => (
        <span
          key={index}
          data-scroll-shard
          data-x={shard.x}
          data-y={shard.y}
          data-rx={shard.rx}
          data-ry={shard.ry}
          style={{ clipPath: shard.clip }}
          className="absolute left-[42%] top-[38%] h-[22%] w-[20%] opacity-0 border border-[#737373]/60 bg-[#737373]/55 dark:border-[#555555]/40 dark:bg-[#333333]/35"
        />
      ))}
    </div>
  );
}

export function ScrollMotion({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const glyphs = Array.from(
      root.querySelectorAll<HTMLElement>("[data-scroll-depth]")
    );
    let frameId = 0;

    const updateMotion = () => {
      frameId = 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = window.scrollY / maxScroll;

      glyphs.forEach((glyph, index) => {
        const phase = (progress * 2.6 + index * 0.42) % 1;
        const direction = index % 2 === 0 ? 1 : -1;
        let opacity: number;
        let scale: number;
        let depth: number;

        if (phase < 0.3) {
          const enter = phase / 0.3;
          opacity = 0.04 + enter * 0.23;
          scale = 0.72 + enter * 0.62;
          depth = -100 + enter * 220;
        } else if (phase < 0.52) {
          const shatter = (phase - 0.3) / 0.22;
          opacity = 0.27 - shatter * 0.24;
          scale = 1.34 + shatter * 0.12;
          depth = 120 + shatter * 100;
        } else if (phase < 0.72) {
          const drift = (phase - 0.52) / 0.2;
          opacity = 0.03;
          scale = 1.46 - drift * 0.72;
          depth = 220 - drift * 320;
        } else {
          const reform = (phase - 0.72) / 0.28;
          opacity = 0.03 + reform * 0.24;
          scale = 0.74 + reform * 0.6;
          depth = -100 + reform * 220;
        }

        const x = Math.sin(phase * Math.PI * 2 + index) * 44 * direction;
        const y = Math.cos(phase * Math.PI * 2 + index) * 48;
        glyph.style.opacity = String(opacity);
        glyph.style.transform = `translate3d(${x}px, ${y}px, ${depth}px) rotateX(${phase * 300 * direction}deg) rotateY(${phase * 420 * direction}deg) scale(${scale})`;

        const shards = glyph.querySelectorAll<HTMLElement>("[data-scroll-shard]");
        shards.forEach((shard) => {
          const xVector = Number(shard.dataset.x);
          const yVector = Number(shard.dataset.y);
          const rotationX = Number(shard.dataset.rx);
          const rotationY = Number(shard.dataset.ry);
          const burst =
            phase >= 0.3 && phase < 0.52
              ? Math.sin(((phase - 0.3) / 0.22) * Math.PI)
              : 0;

          shard.style.opacity = String(burst * 0.35);
          shard.style.transform = `translate3d(${xVector * burst}px, ${yVector * burst}px, ${240 * burst}px) rotateX(${rotationX * burst}deg) rotateY(${rotationY * burst}deg) scale(${0.35 + burst * 0.8})`;
        });
      });
    };

    const onScroll = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateMotion);
    };

    updateMotion();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      style={{ perspective: "1100px" }}
    >
      <div
        data-scroll-depth
        className="absolute -left-12 top-[14vh] h-36 w-36 opacity-[0.05] text-[#737373] [transform-style:preserve-3d] dark:text-[#A1A1A1] md:-left-20 md:h-64 md:w-64"
      >
        <MathGlyph variant="polyhedron" animated={false} className="h-full w-full" />
        <Shards />
      </div>
      <div
        data-scroll-depth
        className="absolute -right-14 top-[42vh] h-40 w-40 opacity-[0.05] text-[#737373] [transform-style:preserve-3d] dark:text-[#A1A1A1] md:-right-24 md:h-72 md:w-72"
      >
        <MathGlyph variant="orbit" animated={false} className="h-full w-full" />
        <Shards />
      </div>
      <div
        data-scroll-depth
        className="absolute bottom-[10vh] left-[28%] h-32 w-32 opacity-[0.05] text-[#737373] [transform-style:preserve-3d] dark:text-[#A1A1A1] md:left-[34%] md:h-52 md:w-52"
      >
        <MathGlyph variant="graph" animated={false} className="h-full w-full" />
        <Shards />
      </div>
    </div>
  );
}
