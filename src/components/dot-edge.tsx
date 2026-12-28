import { MAX_RADIUS, MIN_RADIUS, PITCH } from "@/lib/dot-grid";
import { cn } from "@/lib/utils";

const PINK = "#f4b6e4";
const YELLOW = "#f0fe73";

// Pink dots grow while they are still on the panel, then carry on past its
// edge at full size, where yellow takes over and shrinks away.
const ON_PANEL = 14;
const PINK_PAST_EDGE = 6;
const YELLOW_ROWS = 16;
const ROWS = ON_PANEL + PINK_PAST_EDGE + YELLOW_ROWS;

function radius(row: number) {
  const size = Math.min(1, row / ON_PANEL, (ROWS - 1 - row) / YELLOW_ROWS);
  return MIN_RADIUS + (MAX_RADIUS - MIN_RADIUS) * size;
}

/**
 * Breaks up the bottom edge of the panel above it into the hero's dots. Takes
 * up the space past the edge, and reaches back over the panel.
 */
export function DotEdge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative", className)}
      style={{ height: (ROWS - ON_PANEL) * PITCH }}
    >
      <svg
        className="absolute bottom-0 w-full"
        style={{ height: ROWS * PITCH }}
      >
        <defs>
          <pattern
            id="dots-edge"
            x="50%"
            width={PITCH}
            height={ROWS * PITCH}
            patternUnits="userSpaceOnUse"
          >
            {Array.from({ length: ROWS }, (_, row) => (
              <circle
                key={row}
                cx={PITCH / 2}
                cy={(row + 0.5) * PITCH}
                r={Number(radius(row).toFixed(2))}
                fill={row < ON_PANEL + PINK_PAST_EDGE ? PINK : YELLOW}
              />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots-edge)" />
      </svg>
    </div>
  );
}
