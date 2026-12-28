"use client";

import { useEffect, useRef } from "react";
import { cliff, climber, rock, slide, STILL_POSE } from "@/lib/dot-climber";
import { MAX_RADIUS, PITCH } from "@/lib/dot-grid";
import { distance } from "@/lib/dot-runners";
import { cn } from "@/lib/utils";

const PINK = "#f4b6e4";
const YELLOW = "#f0fe73";
const INK = "#1a181d";

/** Poses per second. Slow enough that each one is seen. */
const SPEED = 7;
/** Where the face of the cliff sits, as a share of the width. */
const FACE = 0.48;
/** Room she needs beside the cliff, in cells. Only matters on a phone. */
const ROOM = 30;
/** Her fill and her outline end this far out from her limbs, in cells. */
const FILL = 0.3;
const OUTLINE = 1.35;
/** How far from the hips the picks can reach, in cells. */
const REACH = 36;

/** A climber with two ice picks, on a cliff that slides down past her. Fills its
    box. */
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
      const face = Math.max(ROOM, Math.round(columns * FACE));
      const hips = Math.round(rows * 0.54);
      const { body, farLeg, picks } = climber(step);
      const slid = slide(step);
      const paths = {
        [PINK]: new Path2D(),
        [INK]: new Path2D(),
        [YELLOW]: new Path2D(),
      };

      for (let row = 0; row < rows; row++) {
        const up = hips - row;
        const cliffRow = up + slid;
        const edge = face - cliff(cliffRow);
        for (let column = 0; column < columns; column++) {
          let color = "";
          let radius = MAX_RADIUS;
          const across = column - face;
          if (Math.abs(up) <= REACH && Math.abs(across) <= REACH) {
            const d = distance(body, across, up);
            const far = d > OUTLINE ? distance(farLeg, across, up) : d;
            if (distance(picks, across, up) <= 0) color = INK;
            else if (far <= OUTLINE) color = far > FILL ? INK : YELLOW;
            if (color) radius += 0.3;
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

  return (
    <div aria-hidden className={cn("relative", className)}>
      {/* Out of the flow, so its pixel size can never stretch the box it is
          measured from. Inline, so that holds even while CSS is missing. */}
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
    </div>
  );
}
