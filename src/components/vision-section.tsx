"use client";

import { useEffect, useRef } from "react";
import { drawTrace, gridSize, traceRows } from "@/lib/dot-chart";

// Scroll distance the section holds for, as a multiple of the viewport.
const HOLD = 6;

export function VisionSection() {
  const holderRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    const apply = () => {
      frame = 0;
      if (!width || !height) return;
      const rect = holder.getBoundingClientRect();
      // Distance the section stays pinned for.
      const span = rect.height - window.innerHeight;
      const progress =
        reducedMotion.matches || span <= 0
          ? 0
          : Math.min(1, Math.max(0, -rect.top / span));

      const { columns, rows } = gridSize(width, height);
      const trace = traceRows(progress, columns, rows);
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
          Raw behavior is chaotic, but it&rsquo;s not when you zoom out.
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
          <div className="min-h-64 border border-white/15 bg-white/5" />
        </div>
      </div>
    </section>
  );
}
