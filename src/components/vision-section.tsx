"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { drawTrace, gridSize, phaseAt, traceRows } from "@/lib/dot-chart";
import { cn } from "@/lib/utils";

// The text beside the graph, one per shape the graph takes, in that order.
const DESCRIPTIONS: { title: string; body: ReactNode }[] = [
  {
    title: "Micro-chaos",
    body: "The next word you’ll type, one impulse purchase, a momentary mood spike. Beyond today’s models — and exactly where we’re headed. The long-term goal is perfect prediction.",
  },
  {
    title: "Stable routines",
    body: (
      <>
        Habit- and constraint-anchored patterns: where you sleep, your commute,
        your spending categories. Measured at up to 93% predictability in the{" "}
        <em>Science</em> mobility work.
      </>
    ),
  },
  {
    title: "Stable aggregates",
    body: "Resting-heart-rate trends, sleep architecture, adherence rates, the slow drift of a cognitive baseline. Averages over the chaos beneath them — highly forecastable. This is where diagnostics live.",
  },
];

// Scroll distance the section holds for, as a multiple of the viewport.
const HOLD = 6;
// How long the graph takes to change from one shape to the next, in ms.
const CHANGE = 500;

export function VisionSection() {
  const holderRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const holder = holderRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!holder || !canvas || !context) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let shown = "";
    // The shape on screen, which follows the current phase.
    let shape = -1;
    let last = 0;

    const apply = () => {
      frame = 0;
      if (!width || !height) return;
      const rect = holder.getBoundingClientRect();
      // Distance the section stays pinned for.
      const span = rect.height - window.innerHeight;
      const scrolled =
        span <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / span));
      const current = phaseAt(scrolled);
      setPhase(current);
      // With reduced motion the graph is one still picture per description.
      const progress = reducedMotion.matches
        ? current / (DESCRIPTIONS.length - 1)
        : scrolled;

      // The graph changes by itself, along with the text, so that it never
      // rests between two shapes.
      const now = performance.now();
      const step = last ? (now - last) / CHANGE : 0;
      if (shape < 0 || reducedMotion.matches) shape = current;
      else if (shape < current) shape = Math.min(current, shape + step);
      else shape = Math.max(current, shape - step);
      last = shape === current ? 0 : now;
      if (last) queue();

      const { columns, rows } = gridSize(width, height);
      const trace = traceRows(progress, shape, columns, rows);
      // Only redraw when a dot changes.
      const key = trace.join();
      if (key === shown) return;
      shown = key;
      drawTrace(context, width, height, trace, rows);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const resize = new ResizeObserver(() => {
      const scale = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      // Resizing clears the canvas, so draw again before the next paint.
      shown = "";
      apply();
    });

    resize.observe(canvas);
    window.addEventListener("scroll", queue, { passive: true });
    reducedMotion.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      reducedMotion.removeEventListener("change", queue);
    };
  }, []);

  return (
    <section
      id="vision"
      ref={holderRef}
      className="relative scroll-mt-0 bg-ink text-white"
      style={{ height: `${HOLD * 100}vh` }}
    >
      {/* Pinned for the length of the holder above, so the trace changes in
          place while the page scrolls past it. */}
      <div className="sticky top-0 flex h-dvh flex-col px-10 py-20 sm:px-20">
        <h2 className="max-w-4xl font-heading text-2xl leading-snug font-normal tracking-tight text-balance sm:text-4xl">
          Our goal at Mantis is to empower clinicians, hospitals, and patients to
          better make these predictions.
        </h2>

        <div className="mt-8 grid flex-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative min-h-64">
            {/* Out of the flow, so its pixel size can never stretch the box it
                is measured from. Inline, so that holds even while CSS is
                missing. */}
            <canvas
              ref={canvasRef}
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
            />
          </div>
          {/* The descriptions share one cell, so the box fits the longest. Only
              the current one shows, but screen readers get all three. */}
          <div className="grid min-h-64 border border-white/15 bg-white/5 p-6 lg:p-8">
            {DESCRIPTIONS.map(({ title, body }, index) => (
              <div
                key={title}
                className={cn(
                  "col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none",
                  // The old text is gone before the new one fades in.
                  index === phase
                    ? "delay-200"
                    : "pointer-events-none opacity-0",
                )}
              >
                <h3 className="font-heading text-2xl leading-tight font-normal tracking-tight lg:text-3xl">
                  {title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-white/80 lg:text-lg lg:leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
