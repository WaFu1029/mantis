"use client";

import { useEffect, useRef } from "react";
import { MAX_RADIUS, MIN_RADIUS, PITCH } from "@/lib/dot-grid";

/** A glow made of dots, largest in the middle and shrinking to nothing at the
    edge of its box. */
export function DotHalo({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const resize = new ResizeObserver(() => {
      const scale = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.fillStyle = color;
      context.beginPath();
      for (let y = PITCH / 2; y < height; y += PITCH) {
        for (let x = PITCH / 2; x < width; x += PITCH) {
          // 0 in the middle, 1 at the edge, along a rounded box.
          const out = Math.hypot(
            ((2 * x) / width - 1) ** 2,
            ((2 * y) / height - 1) ** 2,
          );
          const radius = MAX_RADIUS * Math.min(1, (1 - out) * 1.5);
          if (radius < MIN_RADIUS) continue;
          context.moveTo(x + radius, y);
          context.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      context.fill();
    });
    resize.observe(canvas);
    return () => resize.disconnect();
  }, [color]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
