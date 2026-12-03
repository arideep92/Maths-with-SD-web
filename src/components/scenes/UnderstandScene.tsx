"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, StepForward } from "lucide-react";
import { MathFormula } from "@/components/ui/MathFormula";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";

const EQUATION_STEPS = [
  {
    id: 1,
    tag: "01. First Hint",
    title: "Undo the constant term first",
    latex: "2x + 5 - 5 = 15 - 5",
    explanation: "Notice that +5 is added to 2x. Subtract 5 from both sides to isolate the 2x term.",
  },
  {
    id: 2,
    tag: "02. Next Calculation",
    title: "Simplify both sides",
    latex: "2x = 10",
    explanation: "The +5 and -5 cancel on the left, leaving 2x equal to 10.",
  },
  {
    id: 3,
    tag: "03. Final Answer",
    title: "Divide equally by 2",
    latex: "x = \\frac{10}{2} = 5",
    explanation: "Dividing both sides by 2 gives the exact solution x = 5.",
  },
  {
    id: 4,
    tag: "04. The Reasoning",
    title: "Why this always holds",
    latex: "2(5) + 5 = 15",
    explanation:
      "An equation is a balance scale. When you apply the same operation to both sides, the equality never breaks, so you never need to memorize 'move across and flip the sign'.",
  },
];

export function UnderstandScene({ quality }: { quality: AdaptiveQuality }) {
  const [tangentX, setTangentX] = useState(1.1);
  const [revealedCount, setRevealedCount] = useState(0);
  const [graphDrawn, setGraphDrawn] = useState(false);
  const svgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (quality.reducedMotion) {
      setGraphDrawn(true);
      return;
    }
    const el = svgWrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setGraphDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGraphDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [quality.reducedMotion]);

  const f = (x: number) => Math.sin(x) + 0.35 * Math.cos(2 * x);
  const df = (x: number) => Math.cos(x) - 0.7 * Math.sin(2 * x);

  const width = 480;
  const height = 240;
  const xMin = -3.2;
  const xMax = 3.2;
  const yMin = -1.7;
  const yMax = 1.7;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
  const toSvgY = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height;

  const curvePath = Array.from({ length: 90 }, (_, i) => {
    const x = xMin + (i / 89) * (xMax - xMin);
    const sx = toSvgX(x).toFixed(1);
    const sy = toSvgY(f(x)).toFixed(1);
    return `${i === 0 ? "M" : "L"}${sx},${sy}`;
  }).join(" ");

  const y0 = f(tangentX);
  const slope = df(tangentX);
  const tSpan = 1.25;

  return (
    <section
      id="understand"
      className="border-t border-black/[0.10] bg-[#F5F5F7] py-24 text-[#111111] dark:border-white/[0.12] dark:bg-[#141414] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#777777] dark:text-[#929292]">
            02 / Understand
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            SEE MATHEMATICS DIFFERENTLY.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#777777] dark:text-[#929292]">
            Explore an equation one logical step at a time, or slide along a smooth curve to watch
            how slope changes at every point.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Panel 1: Step-by-Step Equation Explorer */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/[0.10] bg-[#FFFFFF] p-6 dark:border-white/[0.12] dark:bg-[#1C1C1E] sm:p-8">
            <div>
              <div className="flex items-center justify-between text-xs text-[#777777] dark:text-[#929292]">
                <span className="font-medium uppercase tracking-wider">
                  Step-by-Step Equation Explorer
                </span>
                <span className="font-mono">
                  {revealedCount} / {EQUATION_STEPS.length}
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-black/[0.10] bg-[#F5F5F7] px-5 py-6 text-center dark:border-white/[0.12] dark:bg-[#050505]">
                <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#777777] dark:text-[#929292]">
                  Solve for x
                </p>
                <div className="text-2xl font-medium sm:text-3xl">
                  <MathFormula latex="2x + 5 = 15" display />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedCount((c) => Math.min(EQUATION_STEPS.length, c + 1))
                  }
                  disabled={revealedCount >= EQUATION_STEPS.length}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-[#FFFFFF] transition-all hover:opacity-85 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#F5F5F5] dark:text-[#050505] dark:focus-visible:outline-[#F5F5F5]"
                >
                  <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {revealedCount === 0
                      ? "Reveal First Hint"
                      : revealedCount < EQUATION_STEPS.length
                        ? "Next Step"
                        : "All Steps Shown"}
                  </span>
                </button>

                {revealedCount < EQUATION_STEPS.length && (
                  <button
                    type="button"
                    onClick={() => setRevealedCount(EQUATION_STEPS.length)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-black/[0.10] px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.12] dark:text-[#F5F5F5] dark:hover:bg-[#141414] dark:focus-visible:outline-[#F5F5F5]"
                  >
                    Show All
                  </button>
                )}

                {revealedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setRevealedCount(0)}
                    aria-label="Reset equation steps"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-black/[0.10] px-4 py-2.5 text-xs font-medium text-[#777777] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/[0.12] dark:text-[#929292] dark:hover:text-[#F5F5F5] dark:focus-visible:outline-[#F5F5F5]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="mt-5 divide-y divide-black/[0.10] dark:divide-white/[0.12]">
                {EQUATION_STEPS.slice(0, revealedCount).map((step) => (
                  <div key={step.id} className="animate-editorial-reveal py-4 first:pt-2 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#777777] dark:text-[#929292]">
                        {step.tag}
                      </span>
                      <span className="text-sm font-medium text-[#111111] dark:text-[#F5F5F5]">
                        <MathFormula latex={step.latex} />
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#777777] dark:text-[#929292]">
                      {step.explanation}
                    </p>
                  </div>
                ))}

                {revealedCount === 0 && (
                  <p className="py-5 text-xs leading-relaxed text-[#777777] dark:text-[#929292]">
                    Tap &ldquo;Reveal First Hint&rdquo; to walk through the reasoning step by step.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Panel 2: Self-Drawing Curve & Derivative Tangent */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/[0.10] bg-[#FFFFFF] p-6 dark:border-white/[0.12] dark:bg-[#1C1C1E] sm:p-8">
            <div>
              <div className="flex items-center justify-between text-xs text-[#777777] dark:text-[#929292]">
                <span className="font-medium uppercase tracking-wider">Derivative Tangent</span>
                <span className="font-mono">m = {slope.toFixed(2)}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold">
                Slope Along a Smooth Curve
              </h3>
              <p className="mt-1.5 text-sm text-[#777777] dark:text-[#929292]">
                Slide <MathFormula latex="x_0" /> below and watch how the tangent line levels out
                whenever <MathFormula latex="f'(x) = 0" />.
              </p>
            </div>

            <div
              ref={svgWrapRef}
              className="my-6 overflow-hidden rounded-xl border border-black/[0.10] bg-[#F5F5F7] p-3 dark:border-white/[0.12] dark:bg-[#050505]"
            >
              <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="Interactive curve showing the tangent line and slope at the selected x coordinate"
                className="h-auto w-full"
              >
                <line
                  x1="0"
                  y1={toSvgY(0)}
                  x2={width}
                  y2={toSvgY(0)}
                  className="stroke-black/20 dark:stroke-white/20"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <line
                  x1={toSvgX(0)}
                  y1="0"
                  x2={toSvgX(0)}
                  y2={height}
                  className="stroke-black/20 dark:stroke-white/20"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <path
                  d={curvePath}
                  fill="none"
                  pathLength={1000}
                  strokeDasharray={1000}
                  strokeDashoffset={graphDrawn ? 0 : 1000}
                  style={{
                    transition: quality.reducedMotion
                      ? "none"
                      : "stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="stroke-[#111111] dark:stroke-[#F5F5F5]"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1={toSvgX(tangentX - tSpan)}
                  y1={toSvgY(y0 - slope * tSpan)}
                  x2={toSvgX(tangentX + tSpan)}
                  y2={toSvgY(y0 + slope * tSpan)}
                  className="stroke-[#777777] dark:stroke-[#929292]"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <circle
                  cx={toSvgX(tangentX)}
                  cy={toSvgY(y0)}
                  r="6"
                  className="fill-[#111111] stroke-white dark:fill-[#F5F5F5] dark:stroke-[#050505]"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-[#777777] dark:text-[#929292]">
                <MathFormula latex={`x_0 = ${tangentX.toFixed(2)}`} />
                <MathFormula latex={`f(x_0) = ${y0.toFixed(2)}`} />
              </div>
              <input
                type="range"
                min={-2.8}
                max={2.8}
                step={0.05}
                value={tangentX}
                onChange={(e) => setTangentX(parseFloat(e.target.value))}
                aria-label="Move tangent point along x-axis"
                className="mt-2.5 h-2 w-full cursor-pointer accent-[#111111] dark:accent-[#F5F5F5]"
              />

              <div className="mt-6 flex items-center gap-3.5 border-t border-black/[0.10] pt-5 dark:border-white/[0.12]">
                <img
                  src="/assets/images/classroom/chalkboard-pure-math.webp"
                  alt="Handwritten mathematics equations on a chalkboard"
                  className="h-12 w-16 shrink-0 rounded-lg object-cover grayscale"
                  loading="lazy"
                />
                <p className="text-xs leading-relaxed text-[#777777] dark:text-[#929292]">
                  Visual clarity paired with clear written steps for school boards and entrance
                  papers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
