"use client";

import { useEffect, useRef } from "react";
import { MAX_RADIUS, PITCH } from "@/lib/dot-grid";
import { BEAT_COLUMNS, heartbeat, SPIKE_COLUMN } from "@/lib/heartbeat";

const YELLOW = "#f0fe73";
// The hero's own colors, for clearing dots around the line and bringing them
// back along the tail.
const BLUE = "#3763c8";
const PINK = "#f4b6e4";

/** Height of the drawing, in cells. */
const ROWS = 32;
/** Rows between the resting line and the bottom edge. */
const BASELINE = 13;
/** Moves in a second. Few enough that the motion looks a little choppy. */
const STEPS_PER_SECOND = 16;
/** Columns the beat moves each time. */
const STEP = 4;
/** Empty moves after a beat has left, before the next one starts. */
const REST = 8;

/**
 * One heartbeat at a time, crossing the hero's dot grid from left to right.
 * Has to sit at the bottom center of DotTransition so that the grids line up.
 */
export function DotPulse({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const holder = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !holder || !context) return;

    const cells = heartbeat();
    const scale = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let columns = 0;
    let frame = 0;
    let visible = false;
    let started = 0;
    let shown: number | null = null;

    function dot(x: number, y: number, radius: number, color: string) {
      context!.fillStyle = color;
      context!.beginPath();
      context!.arc(x, y, radius, 0, Math.PI * 2);
      context!.fill();
    }

    /** Draws the beat with its tail starting at the given column. */
    function draw(start: number) {
      if (start === shown) return;
      shown = start;
      context!.clearRect(0, 0, columns * PITCH, ROWS * PITCH);

      for (const { column, height, lit, strength } of cells) {
        const left = (start + column) * PITCH;
        if (left < 0 || left >= columns * PITCH) continue;
        const top = (ROWS - BASELINE - height - 1) * PITCH;
        const x = left + PITCH / 2;
        const y = top + PITCH / 2;

        context!.fillStyle = BLUE;
        context!.fillRect(left, top, PITCH, PITCH);
        if (lit) {
          if (strength < 1) dot(x, y, MAX_RADIUS, PINK);
          context!.globalAlpha = strength;
          dot(x, y, MAX_RADIUS + 0.3 * strength, YELLOW);
          context!.globalAlpha = 1;
        } else if (strength < 1) {
          dot(x, y, MAX_RADIUS * (1 - strength), PINK);
        }
      }
    }

    function tick(now: number) {
      started ||= now;
      const steps = Math.floor(((now - started) / 1000) * STEPS_PER_SECOND);
      const crossing = Math.ceil((columns + BEAT_COLUMNS) / STEP) + REST;
      draw((steps % crossing) * STEP - BEAT_COLUMNS);
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(columns / 2 - SPIKE_COLUMN);
      } else if (visible) {
        frame = requestAnimationFrame(tick);
      }
    }

    function resize() {
      // An even number of columns keeps the drawing on the grid.
      const next = Math.ceil(holder!.clientWidth / PITCH / 2) * 2;
      if (next === columns) return;
      columns = next;
      canvas!.width = columns * PITCH * scale;
      canvas!.height = ROWS * PITCH * scale;
      canvas!.style.width = `${columns * PITCH}px`;
      context!.scale(scale, scale);
      shown = null;
      update();
    }

    const size = new ResizeObserver(resize);
    size.observe(holder);
    // Stop drawing while the hero is scrolled out of view.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    intersection.observe(holder);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      intersection.disconnect();
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ height: ROWS * PITCH, maxWidth: "none" }}
    />
  );
}
