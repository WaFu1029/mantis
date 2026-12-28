"use client";

import { useEffect, useRef } from "react";
import {
  cliff,
  climber,
  rock,
  ROWS_PER_POSE,
  STILL_POSE,
} from "@/lib/dot-climber";
import { MAX_RADIUS, PITCH } from "@/lib/dot-grid";
import { distance } from "@/lib/dot-runners";

const PINK = "#f4b6e4";
const YELLOW = "#f0fe73";
const INK = "#1a181d";

/** Poses per second. Slow enough that each one is seen. */
const SPEED = 6;
/** Where the face of the cliff sits, as a share of the width. */
const FACE = 0.48;
/** Width of the climber's outline, in cells. */
const OUTLINE = 1;
/** How far from the hips the climber can reach, in cells. */
const REACH = 30;

/** Someone climbing a cliff that slides down past them. Fills its box. */
export function DotClimber({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let width = 0;
    let height = 0;
    let shown = -1;

    function draw(step: number) {
      // Only redraw when the pose changes.
      if (step === shown || !width || !height) return;
      shown = step;

      const columns = Math.ceil(width / PITCH);
      const rows = Math.ceil(height / PITCH);
      const face = Math.round(columns * FACE);
      const hips = Math.round(rows * 0.54);
      const layers = climber(step);
      const paths = {
        [PINK]: new Path2D(),
        [INK]: new Path2D(),
        [YELLOW]: new Path2D(),
      };

      for (let row = 0; row < rows; row++) {
        const up = hips - row;
        const cliffRow = up + step * ROWS_PER_POSE;
        const edge = face - cliff(cliffRow);
        for (let column = 0; column < columns; column++) {
          let color = "";
          let radius = MAX_RADIUS;
          const across = column - face;
          if (Math.abs(up) <= REACH && Math.abs(across) <= REACH) {
            for (const limbs of layers) {
              const d = distance(limbs, across, up);
              if (d > OUTLINE) continue;
              color = d > 0 ? INK : YELLOW;
              radius += 0.3;
              break;
            }
          }
          if (!color && column >= edge) {
            color = PINK;
            const depth = column - edge;
            radius *= depth < 2 ? 1 : rock(across, cliffRow);
          }
          if (!color) continue;
          const x = (column + 0.5) * PITCH;
          const y = (row + 0.5) * PITCH;
          const path = paths[color as keyof typeof paths];
          path.moveTo(x + radius, y);
          path.arc(x, y, radius, 0, Math.PI * 2);
        }
      }

      context!.clearRect(0, 0, width, height);
      for (const [color, path] of Object.entries(paths)) {
        context!.fillStyle = color;
        context!.fill(path);
      }
    }

    function tick(now: number) {
      draw(Math.floor((now / 1000) * SPEED));
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(STILL_POSE);
      } else if (visible) {
        frame = requestAnimationFrame(tick);
      }
    }

    const resize = new ResizeObserver(() => {
      const scale = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      // Resizing clears the canvas, so draw again before the next paint.
      const step = shown < 0 ? STILL_POSE : shown;
      shown = -1;
      draw(step);
    });
    // Stop drawing while the section is scrolled out of view.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    intersection.observe(canvas);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
