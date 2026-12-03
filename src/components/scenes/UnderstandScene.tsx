"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, StepForward } from "lucide-react";
import { MathFormula } from "@/components/ui/MathFormula";
import type { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";

const EQUATION_STEPS = [
  {
    id: 1,
    tag: "01. Hint",
    latex: "2x + 5 - 5 = 15 - 5",
    explanation: "Subtract 5 from both sides to isolate the 2x term.",
  },
  {
    id: 2,
    tag: "02. Simplify",
    latex: "2x = 10",
    explanation: "The constants cancel on the left, leaving 2x equal to 10.",
  },
  {
    id: 3,
    tag: "03. Answer",
    latex: "x = \\frac{10}{2} = 5",
    explanation: "Divide both sides equally by 2 to get x = 5.",
  },
  {
    id: 4,
    tag: "04. Why It Works",
    latex: "2(5) + 5 = 15",
    explanation:
      "Doing the same operation to both sides keeps the equation balanced, so you never guess sign rules.",
  },
];

export function UnderstandScene({ quality }: { quality: AdaptiveQuality }) {
  const [tangentX, setTangentX] = useState(1.1);
  const [revealedCount, setRevealedCount] = useState(0);
  const [mobilePanel, setMobilePanel] = useState<"equation" | "curve">("equation");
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [quality.reducedMotion, mobilePanel]);

  const f = (x: number) => Math.sin(x) + 0.35 * Math.cos(2 * x);
  const df = (x: number) => Math.cos(x) - 0.7 * Math.sin(2 * x);

  const width = 480;
  const height = 220;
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
      className="border-t border-[#E7E7E5] bg-[#FAFAF8] py-14 text-[#171717] dark:border-[#292929] dark:bg-[#111111] dark:text-[#F5F5F5] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#686868] dark:text-[#A1A1A1]">
              02 / Understand
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] sm:mt-3 sm:text-5xl">
              SEE MATHEMATICS DIFFERENTLY.
            </h2>
          </div>

          {/* Mobile switcher to keep Understand compact */}
          <div className="inline-flex self-start rounded-full border border-[#E7E7E5] bg-[#FFFFFF] p-1 dark:border-[#292929] dark:bg-[#080808] lg:hidden">
            <button
              type="button"
              onClick={() => setMobilePanel("equation")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                mobilePanel === "equation"
                  ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                  : "text-[#686868] dark:text-[#A1A1A1]"
              }`}
            >
              Equation Steps
            </button>
            <button
              type="button"
              onClick={() => setMobilePanel("curve")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                mobilePanel === "curve"
                  ? "bg-[#171717] text-[#FAFAF8] dark:bg-[#F5F5F5] dark:text-[#080808]"
                  : "text-[#686868] dark:text-[#A1A1A1]"
              }`}
            >
              Curve &amp; Slope
            </button>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-10">
          {/* Panel 1: Step-by-Step Equation Explorer */}
          <div
            className={`${
              mobilePanel === "equation" ? "flex" : "hidden"
            } flex-col justify-between rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] p-5 dark:border-[#292929] dark:bg-[#080808] sm:p-8 lg:flex`}
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#686868] dark:text-[#A1A1A1]">
                <span className="font-medium uppercase tracking-wider">Equation Explorer</span>
                <span className="font-mono">
                  {revealedCount} / {EQUATION_STEPS.length}
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-4 py-4 text-center dark:border-[#292929] dark:bg-[#111111] sm:py-5">
                <div className="text-xl font-medium sm:text-3xl">
                  <MathFormula latex="2x + 5 = 15" display />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedCount((c) => Math.min(EQUATION_STEPS.length, c + 1))
                  }
                  disabled={revealedCount >= EQUATION_STEPS.length}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full bg-[#171717] px-5 py-2 text-xs font-medium text-[#FAFAF8] transition-all hover:opacity-88 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:bg-[#F5F5F5] dark:text-[#080808] dark:focus-visible:outline-[#F5F5F5]"
                >
                  <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {revealedCount === 0
                      ? "Reveal First Hint"
                      : revealedCount < EQUATION_STEPS.length
                        ? "Next Step"
                        : "Complete"}
                  </span>
                </button>

                {revealedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setRevealedCount(0)}
                    aria-label="Reset equation steps"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#E7E7E5] px-4 py-2 text-xs font-medium text-[#686868] transition-colors hover:text-[#171717] dark:border-[#292929] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="mt-4 divide-y divide-[#E7E7E5] dark:divide-[#292929]">
                {EQUATION_STEPS.slice(0, revealedCount).map((step) => (
                  <div key={step.id} className="animate-editorial-reveal py-3 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#686868] dark:text-[#A1A1A1]">
                        {step.tag}
                      </span>
                      <span className="text-sm font-medium text-[#171717] dark:text-[#F5F5F5]">
                        <MathFormula latex={step.latex} />
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#686868] dark:text-[#A1A1A1]">
                      {step.explanation}
                    </p>
                  </div>
                ))}

                {revealedCount === 0 && (
                  <p className="py-4 text-xs text-[#686868] dark:text-[#A1A1A1]">
                    Tap &ldquo;Reveal First Hint&rdquo; to trace each logical step.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Panel 2: Self-Drawing Curve & Derivative Tangent */}
          <div
            className={`${
              mobilePanel === "curve" ? "flex" : "hidden"
            } flex-col justify-between rounded-2xl border border-[#E7E7E5] bg-[#FFFFFF] p-5 dark:border-[#292929] dark:bg-[#080808] sm:p-8 lg:flex`}
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#686868] dark:text-[#A1A1A1]">
                <span className="font-medium uppercase tracking-wider">Derivative Tangent</span>
                <span className="font-mono">m = {slope.toFixed(2)}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-semibold sm:text-xl">
                Slope Along a Smooth Curve
              </h3>
            </div>

            <div
              ref={svgWrapRef}
              className="my-4 overflow-hidden rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] p-2.5 dark:border-[#292929] dark:bg-[#111111]"
            >
              <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="Interactive curve showing the tangent line and slope"
                className="h-auto w-full"
              >
                <line
                  x1="0"
                  y1={toSvgY(0)}
                  x2={width}
                  y2={toSvgY(0)}
                  className="stroke-[#E7E7E5] dark:stroke-[#292929]"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <line
                  x1={toSvgX(0)}
                  y1="0"
                  x2={toSvgX(0)}
                  y2={height}
                  className="stroke-[#E7E7E5] dark:stroke-[#292929]"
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
                      : "stroke-dashoffset 1000ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="stroke-[#171717] dark:stroke-[#F5F5F5]"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1={toSvgX(tangentX - tSpan)}
                  y1={toSvgY(y0 - slope * tSpan)}
                  x2={toSvgX(tangentX + tSpan)}
                  y2={toSvgY(y0 + slope * tSpan)}
                  className="stroke-[#686868] dark:stroke-[#A1A1A1]"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <circle
                  cx={toSvgX(tangentX)}
                  cy={toSvgY(y0)}
                  r="6"
                  className="fill-[#171717] stroke-[#FAFAF8] dark:fill-[#F5F5F5] dark:stroke-[#080808]"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-[#686868] dark:text-[#A1A1A1]">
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
                className="mt-2 h-2 w-full cursor-pointer accent-[#171717] dark:accent-[#F5F5F5]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
