"use client";

import { useState } from "react";
import { MathFormula } from "@/components/ui/MathFormula";

const TRANSFORMATION_STEPS = [
  {
    label: "01. Standard Form",
    latex: "f(x) = x^2 - 6x + 5",
    note: "Shows the y-intercept (5) and upward curvature (+1), while keeping the turning point hidden.",
  },
  {
    label: "02. Complete the Square",
    latex: "f(x) = (x^2 - 6x + 9) - 9 + 5",
    note: "Adding and subtracting (b/2)² = 9 keeps the expression balanced and exposes mirror symmetry.",
  },
  {
    label: "03. Vertex Form",
    latex: "f(x) = (x - 3)^2 - 4",
    note: "Reads off the minimum value (-4) at x = 3 and the axis of symmetry at x = 3.",
  },
  {
    label: "04. Factored Form",
    latex: "f(x) = (x - 1)(x - 5)",
    note: "The x-intercepts x = 1 and x = 5 appear directly without guessing.",
  },
];

export function UnderstandScene() {
  const [tangentX, setTangentX] = useState(1.1);
  const [stepIdx, setStepIdx] = useState(0);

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
      className="border-t border-black/[0.08] bg-[#F5F5F5] py-24 text-[#111111] dark:border-white/[0.08] dark:bg-[#141414] dark:text-[#F5F5F5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#98989D]">
            02 / Understand
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            See Why a Rule Works.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
            Drag the point along the curve to watch how slope changes, or click through a quadratic
            step by step to see why each line follows from the previous one.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Panel 1: Live Tangent */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-[#FFFFFF] p-6 dark:border-white/[0.1] dark:bg-[#050505] sm:p-8">
            <div>
              <div className="flex items-center justify-between text-xs text-[#6E6E73] dark:text-[#98989D]">
                <span className="font-medium uppercase tracking-wider">Derivative Tangent</span>
                <span className="font-mono">m = {slope.toFixed(2)}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold">
                Slope Along a Smooth Curve
              </h3>
              <p className="mt-1.5 text-sm text-[#6E6E73] dark:text-[#98989D]">
                Notice how the tangent line levels out whenever <MathFormula latex="f'(x) = 0" /> at
                a peak or valley.
              </p>
            </div>

            <div className="my-6 overflow-hidden rounded-xl border border-black/[0.07] bg-[#F5F5F5] p-3 dark:border-white/[0.08] dark:bg-[#141414]">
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
                  className="stroke-[#111111] dark:stroke-[#F5F5F5]"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1={toSvgX(tangentX - tSpan)}
                  y1={toSvgY(y0 - slope * tSpan)}
                  x2={toSvgX(tangentX + tSpan)}
                  y2={toSvgY(y0 + slope * tSpan)}
                  className="stroke-[#6E6E73] dark:stroke-[#98989D]"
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
              <div className="flex items-center justify-between text-xs text-[#6E6E73] dark:text-[#98989D]">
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
                className="mt-2.5 h-1.5 w-full cursor-pointer accent-[#111111] dark:accent-[#F5F5F5]"
              />
            </div>
          </div>

          {/* Panel 2: Equation Stepper */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-[#FFFFFF] p-6 dark:border-white/[0.1] dark:bg-[#050505] sm:p-8">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#6E6E73] dark:text-[#98989D]">
                Algebraic Equivalence
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold">
                One Quadratic, Four Representations
              </h3>

              <div className="mt-6 divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {TRANSFORMATION_STEPS.map((st, idx) => {
                  const active = idx === stepIdx;
                  return (
                    <button
                      key={st.label}
                      type="button"
                      aria-expanded={active}
                      onClick={() => setStepIdx(idx)}
                      className="block w-full py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F5F5F5]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-xs font-medium uppercase tracking-wider ${
                            active
                              ? "text-[#111111] dark:text-[#F5F5F5]"
                              : "text-[#6E6E73] dark:text-[#98989D]"
                          }`}
                        >
                          {st.label}
                        </span>
                        <span
                          className={`overflow-x-auto text-sm font-medium ${
                            active
                              ? "text-[#111111] dark:text-[#F5F5F5]"
                              : "text-[#6E6E73] dark:text-[#98989D]"
                          }`}
                        >
                          <MathFormula latex={st.latex} />
                        </span>
                      </div>
                      {active && (
                        <p className="mt-2 text-xs leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                          {st.note}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3.5 border-t border-black/[0.08] pt-5 dark:border-white/[0.08]">
              <img
                src="/assets/images/classroom/chalkboard-pure-math.webp"
                alt="Handwritten mathematics equations on a chalkboard"
                className="h-12 w-16 shrink-0 rounded-lg object-cover grayscale"
                loading="lazy"
              />
              <p className="text-xs leading-relaxed text-[#6E6E73] dark:text-[#98989D]">
                Clear visual examples paired with rigorous written steps for school boards and
                entrance exams.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
