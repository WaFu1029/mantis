// Size of one grid cell, in px.
const PITCH = 10;
// Dots grow over this many rows, then stay at the largest size.
const GROWING_ROWS = 18;
const MIN_RADIUS = 0.5;
// Under half a cell, so the color behind always shows between the dots.
const MAX_RADIUS = 4;

const radii = Array.from(
  { length: GROWING_ROWS },
  (_, row) =>
    MIN_RADIUS + ((MAX_RADIUS - MIN_RADIUS) * row) / (GROWING_ROWS - 1),
);

/** A grid of dots that grow row by row, then hold their size to the bottom. */
export function DotTransition({ className }: { className?: string }) {
  const growingHeight = GROWING_ROWS * PITCH;

  return (
    <svg aria-hidden className={className}>
      <defs>
        <pattern
          id="dots-growing"
          x="50%"
          width={PITCH}
          height={growingHeight}
          patternUnits="userSpaceOnUse"
        >
          {radii.map((radius, row) => (
            <circle
              key={row}
              cx={PITCH / 2}
              cy={(row + 0.5) * PITCH}
              r={Number(radius.toFixed(2))}
              fill="currentColor"
            />
          ))}
        </pattern>
        <pattern
          id="dots-full"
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
      <rect width="100%" height={growingHeight} fill="url(#dots-growing)" />
      <rect y={growingHeight} width="100%" height="100%" fill="url(#dots-full)" />
    </svg>
  );
}
