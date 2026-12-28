import { COLUMNS, type Color, FRAMES, type Layer, ROWS } from "@/lib/dot-art";
import { cn } from "@/lib/utils";

const COLORS: Record<Color, string> = {
  ink: "var(--color-ink)",
  white: "var(--color-white)",
  yellow: "#f0fe73",
  pink: "#f4b6e4",
};
/** Width of a dot, as a share of its cell. */
const DOT = 0.84;

/** A picture made of dots. Runs on CSS alone, so it needs no script. */
export function DotArt({
  layers,
  className,
}: {
  layers: Layer[];
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      aria-hidden
      className={className}
      strokeWidth={DOT}
      strokeLinecap="round"
    >
      {layers.map(({ color, frames }, layer) =>
        frames.map((dots, frame) => (
          <path
            key={`${layer}-${frame}`}
            stroke={COLORS[color]}
            // Lines of no length with round ends, which draw as dots.
            d={dots.map(([x, y]) => `M${x + 0.5} ${y + 0.5}h0`).join("")}
            className={cn(
              frames.length > 1 && "animate-dot-frame motion-reduce:animate-none",
              frames.length > 1 &&
                frame < frames.length - 1 &&
                "motion-reduce:hidden",
            )}
            style={
              frames.length > 1
                ? { animationDelay: `${(frame - FRAMES) * 0.15}s` }
                : undefined
            }
          />
        )),
      )}
    </svg>
  );
}
