import { cn } from "@/lib/utils";

// Each glyph is a 13-row bitmap rasterized from stroke centerlines, so every
// stroke lands exactly 3 cells thick. "1" is a lit cell.
const GLYPHS: Record<string, string[]> = {
  M: [
    "1110000000111",
    "1110000000111",
    "1111000001111",
    "1111100011111",
    "1111100011111",
    "1111110111111",
    "1110111110111",
    "1110011100111",
    "1110011100111",
    "1110000000111",
    "1110000000111",
    "1110000000111",
    "1110000000111",
  ],
  A: [
    "11111111111",
    "11111111111",
    "11111111111",
    "11100000111",
    "11100000111",
    "11100000111",
    "11111111111",
    "11111111111",
    "11111111111",
    "11100000111",
    "11100000111",
    "11100000111",
    "11100000111",
  ],
  N: [
    "11100000111",
    "11100000111",
    "11110000111",
    "11110000111",
    "11111000111",
    "11111100111",
    "11101110111",
    "11100111111",
    "11100011111",
    "11100001111",
    "11100001111",
    "11100000111",
    "11100000111",
  ],
  T: [
    "11111111111",
    "11111111111",
    "11111111111",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
    "00001110000",
  ],
  I: [
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
    "111",
  ],
  S: [
    "11111111111",
    "11111111111",
    "11111111111",
    "11100000000",
    "11100000000",
    "11111111111",
    "11111111111",
    "11111111111",
    "00000000111",
    "00000000111",
    "11111111111",
    "11111111111",
    "11111111111",
  ],
};

const WORD = "MANTIS";
/** Columns of air between letters. */
const GAP = 2;
const ROWS = 13;

// Every lit cell of the word as a unit square.
const CELLS: string[] = [];
let columns = 0;
for (const letter of WORD) {
  const glyph = GLYPHS[letter];
  glyph.forEach((row, y) =>
    [...row].forEach((bit, x) => {
      if (bit === "1") CELLS.push(`M${columns + x} ${y}h1v1h-1z`);
    }),
  );
  columns += glyph[0].length + GAP;
}
const COLUMNS = columns - GAP;
const SHAPE = CELLS.join("");

const MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLUMNS} ${ROWS}" shape-rendering="crispEdges"><path d="${SHAPE}"/></svg>`,
)}")`;

/**
 * The word in lit dots, for use on a DotTransition over the brand blue. Each
 * cell of the word is `scale` grid cells wide, so the letters stay on the grid
 * as long as the word is centered on it. Set the size with --scale and --pitch.
 */
export function PixelWordmark({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={WORD}
      className={cn("relative", className)}
      style={{
        width: `calc(${COLUMNS} * var(--scale) * var(--pitch))`,
        height: `calc(${ROWS} * var(--scale) * var(--pitch))`,
      }}
    >
      {/* Clears the background dots under the letters and one cell around,
          which also joins the air between letters. */}
      <svg
        aria-hidden
        viewBox={`0 0 ${COLUMNS} ${ROWS}`}
        className="absolute inset-0 size-full overflow-visible"
      >
        <path
          d={SHAPE}
          fill="var(--color-brand)"
          stroke="var(--color-brand)"
          strokeWidth={2}
        />
      </svg>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle,#f0fe73_calc(var(--pitch)*0.41),transparent_calc(var(--pitch)*0.41+0.5px))] bg-size-[var(--pitch)_var(--pitch)]"
        style={{ maskImage: MASK, maskSize: "100% 100%" }}
      />
    </div>
  );
}
