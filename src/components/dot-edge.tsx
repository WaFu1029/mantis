import { GROWING_ROWS, MIN_RADIUS, PITCH } from "@/lib/dot-grid";
import { cn } from "@/lib/utils";

const HEIGHT = GROWING_ROWS * PITCH;
/** Dots this size cover their whole cell, so the first row reads as solid. */
const SOLID_RADIUS = PITCH * Math.SQRT1_2;

function radius(row: number) {
  const shrink = row / (GROWING_ROWS - 1);
  return SOLID_RADIUS + (MIN_RADIUS - SOLID_RADIUS) * shrink;
}

/**
 * Breaks up the bottom edge of the panel above it into dots on the hero's grid.
 * The dots take the text color, which should match the panel.
 */
export function DotEdge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative", className)}
      style={{ height: HEIGHT }}
    >
      {/* Tucked a pixel under the panel, so no hairline shows between them. */}
      <svg className="absolute -top-px w-full" style={{ height: HEIGHT }}>
        <defs>
          <pattern
            id="dots-edge"
            width={PITCH}
            height={HEIGHT}
            patternUnits="userSpaceOnUse"
          >
            {Array.from({ length: GROWING_ROWS }, (_, row) => (
              <circle
                key={row}
                cx={PITCH / 2}
                cy={(row + 0.5) * PITCH}
                r={Number(radius(row).toFixed(2))}
                fill="currentColor"
              />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots-edge)" />
      </svg>
    </div>
  );
}
