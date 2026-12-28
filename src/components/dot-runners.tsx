"use client";

import { useEffect, useRef } from "react";
import { MAX_RADIUS, PITCH } from "@/lib/dot-grid";
import { distance, pose, RUNNERS } from "@/lib/dot-runners";

const YELLOW = "#f0fe73";
// The hero background, painted over the dots right around each runner.
const BLUE = "#3763c8";

/** Poses in one full stride. Few enough that the motion looks hand drawn. */
const POSES = 8;
/** The pose shown to visitors who prefer reduced motion: mid stride. */
const STILL_POSE = 3;
/** Size of the drawing, in cells. An even width keeps it on the grid. */
const COLUMNS = 60;
const ROWS = 32;
/** Rows between the runners' feet and the bottom edge. */
const GROUND = 6;
/** Distance of each runner from the middle, in cells. */
const SPREAD = 13;
/** Width of the clear outline around a runner, in cells. */
const OUTLINE = 1.3;

/**
 * Two people running in place on the hero's dot grid. Has to sit at the bottom
 * center of DotTransition so that the two grids line up.
 */
export function DotRunners({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const scale = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
    canvas.width = COLUMNS * PITCH * scale;
    canvas.height = ROWS * PITCH * scale;
    context.scale(scale, scale);

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let shown = "";

    function draw(poses: number[]) {
      // Only redraw when somebody changes pose.
      if (poses.join() === shown) return;
      shown = poses.join();
      context!.clearRect(0, 0, COLUMNS * PITCH, ROWS * PITCH);

      RUNNERS.forEach((runner, i) => {
        const limbs = pose(runner, (poses[i] / POSES) * Math.PI * 2);
        const center = COLUMNS / 2 + (i === 0 ? -SPREAD : SPREAD);
        for (let column = 0; column < COLUMNS; column++) {
          for (let row = 0; row < ROWS; row++) {
            const d = distance(
              limbs,
              column + 0.5 - center,
              ROWS - GROUND - row - 0.5,
            );
            if (d > OUTLINE) continue;
            context!.fillStyle = BLUE;
            context!.fillRect(column * PITCH, row * PITCH, PITCH, PITCH);
            if (d > 0.1) continue;
            context!.fillStyle = YELLOW;
            context!.beginPath();
            context!.arc(
              (column + 0.5) * PITCH,
              (row + 0.5) * PITCH,
              MAX_RADIUS + 0.3,
              0,
              Math.PI * 2,
            );
            context!.fill();
          }
        }
      });
    }

    function tick(now: number) {
      draw(
        RUNNERS.map((r) => Math.floor((now / 1000) * r.cadence * POSES) % POSES),
      );
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(RUNNERS.map(() => STILL_POSE));
      } else if (visible) {
        frame = requestAnimationFrame(tick);
      }
    }

    // Stop drawing while the hero is scrolled out of view.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    intersection.observe(canvas);
    reducedMotion.addEventListener("change", update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ width: COLUMNS * PITCH, height: ROWS * PITCH, maxWidth: "none" }}
    />
  );
}
