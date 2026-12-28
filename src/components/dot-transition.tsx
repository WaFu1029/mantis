import { useId } from "react";
import { GROWING_ROWS, MAX_RADIUS, PITCH, rowRadius } from "@/lib/dot-grid";

/** A grid of dots that grow row by row, then hold their size to the bottom. */
export function DotTransition({ className }: { className?: string }) {
  const growingHeight = GROWING_ROWS * PITCH;
  // The hero and the footer both draw one.
  const id = useId();

  return (
    <svg aria-hidden className={className}>
      <defs>
        <pattern
          id={`${id}-growing`}
          x="50%"
          width={PITCH}
          height={growingHeight}
          patternUnits="userSpaceOnUse"
        >
          {Array.from({ length: GROWING_ROWS }, (_, row) => (
            <circle
              key={row}
              cx={PITCH / 2}
              cy={(row + 0.5) * PITCH}
              r={Number(rowRadius(row).toFixed(2))}
              fill="currentColor"
            />
          ))}
        </pattern>
        <pattern
          id={`${id}-full`}
          x="50%"
          width={PITCH}
          height={PITCH}
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx={PITCH / 2}
            cy={PITCH / 2}
            r={MAX_RADIUS}
            fill="currentColor"
          />
        </pattern>
      </defs>
      <rect width="100%" height={growingHeight} fill={`url(#${id}-growing)`} />
      <rect y={growingHeight} width="100%" height="100%" fill={`url(#${id}-full)`} />
    </svg>
  );
}
