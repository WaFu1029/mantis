// The dot pictures on the findings cards, on a COLUMNS by ROWS grid. Each one is
// a stack of layers. A layer with several frames plays them in a loop, and its
// last frame is what visitors who prefer reduced motion see.

export const COLUMNS = 36;
export const ROWS = 24;
/** Frames in an animated layer. Matches the dot-frame keyframes. */
export const FRAMES = 8;

export type Dot = [column: number, row: number];
export type Color = "ink" | "white" | "yellow" | "pink";
export type Layer = { color: Color; frames: Dot[][] };

const LETTERS: Record<string, Color> = { "#": "ink", o: "white", "*": "yellow" };

const eachFrame = (draw: (frame: number) => Dot[]) =>
  Array.from({ length: FRAMES }, (_, frame) => draw(frame));

/** Turns rows of text into still layers, with the top left corner at a cell. */
function fromText(rows: string[], left: number, top: number): Layer[] {
  return Object.entries(LETTERS).map(([letter, color]) => ({
    color,
    frames: [
      rows.flatMap((line, row) =>
        [...line].flatMap((cell, column): Dot[] =>
          cell === letter ? [[left + column, top + row]] : [],
        ),
      ),
    ],
  }));
}

/** Every cell of the grid that passes a test. */
function where(test: (column: number, row: number) => boolean) {
  const dots: Dot[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      if (test(column, row)) dots.push([column, row]);
    }
  }
  return dots;
}

// A map pin standing on a route that keeps moving past it.
const MIDDLE = (COLUMNS - 1) / 2;
const HEAD = { row: 8, radius: 7.2, hole: 3 };
const TIP = 20;

function inPin(column: number, row: number) {
  const x = Math.abs(column - MIDDLE);
  if (Math.hypot(x, row - HEAD.row) <= HEAD.radius) return true;
  // The sides run straight from the head to the tip.
  return (
    row > HEAD.row + 3 && row <= TIP && x <= ((TIP + 1 - row) / 9) * 6.4
  );
}
const inHole = (column: number, row: number) =>
  Math.hypot(column - MIDDLE, row - HEAD.row) <= HEAD.hole;
const routeRow = (column: number) =>
  Math.round(20.5 - 2 * Math.sin(((column - MIDDLE) / COLUMNS) * Math.PI * 2));

export const PIN: Layer[] = [
  {
    color: "white",
    frames: eachFrame((frame) =>
      where(
        (column, row) =>
          (row === routeRow(column) || row === routeRow(column) + 1) &&
          (column - frame + FRAMES) % 4 < 2 &&
          !inPin(column, row),
      ),
    ),
  },
  { color: "ink", frames: [where((c, r) => inPin(c, r) && !inHole(c, r))] },
  { color: "yellow", frames: [where(inHole)] },
];

// A thumbs-up, with sparks that flash around the thumb.
const HAND = [
  "...........###........",
  "..........#oo##.......",
  "..........#ooo#.......",
  "..........#ooo#.......",
  ".........##ooo#.......",
  ".........#oooo#.......",
  "........##ooo##.......",
  ".......##oooo########.",
  "####..##ooooooooooooo#",
  "####.##oooooooooooooo#",
  "######ooooooooooo#####",
  "#####ooooooooooooooo##",
  "#####oooooooooooooooo#",
  "#####oooooooooooo#####",
  "#####oooooooooooooo##.",
  "#####ooooooooooooooo#.",
  "#####ooooooooooo#####.",
  "######oooooooooooo##..",
  "####.##ooooooooooo#...",
  "####..#############...",
];
const NEAR_SPARKS: Dot[] = [
  [13, 3], [12, 2], [24, 3], [25, 2], [26, 7], [27, 7], [11, 7], [10, 7],
];
const FAR_SPARKS: Dot[] = [
  [11, 1], [10, 0], [26, 1], [27, 0], [29, 7], [30, 7], [8, 7], [7, 7],
];

export const THUMB: Layer[] = [
  ...fromText(HAND, 7, 3),
  {
    color: "yellow",
    frames: eachFrame((frame) =>
      frame < 2
        ? []
        : frame < 4
          ? NEAR_SPARKS
          : frame < 6
            ? FAR_SPARKS
            : [...NEAR_SPARKS, ...FAR_SPARKS],
    ),
  },
];

// A smartwatch, with a pulse that draws itself across the face.
const FACE = { left: 9, right: 26, top: 4, bottom: 19 };
const PULSE_LEFT = FACE.left + 2;
/** Height of the pulse in each column, as the rows it covers above the middle. */
const PULSE = [
  [0, 0], [0, 0], [0, 1], [1, 1], [0, 1], [-1, 0], [-1, 5], [-4, 5],
  [-4, 0], [0, 0], [0, 2], [2, 2], [0, 2], [0, 0],
];

function inFace(column: number, row: number) {
  const x = Math.max(FACE.left - column, column - FACE.right);
  const y = Math.max(FACE.top - row, row - FACE.bottom);
  // Two steps cut off each corner.
  return x <= 0 && y <= 0 && x + y <= -2;
}
function inWatch(column: number, row: number) {
  const strap =
    column >= FACE.left + 4 &&
    column <= FACE.right - 4 &&
    (row < FACE.top || row > FACE.bottom);
  const crown =
    column === FACE.right + 1 && row >= FACE.top + 5 && row <= FACE.top + 8;
  return strap || crown;
}

export const WATCH: Layer[] = [
  { color: "ink", frames: [where((c, r) => inFace(c, r) || inWatch(c, r))] },
  {
    color: "white",
    frames: eachFrame((frame) =>
      PULSE.slice(0, frame * 2 + 2).flatMap(([low, high], column) =>
        Array.from(
          { length: high - low + 1 },
          (_, i): Dot => [PULSE_LEFT + column, 12 - low - i],
        ),
      ),
    ),
  },
];
