// The heartbeat in the home hero, worked out once as cells on the dot grid.

/** The beat as [column, height] corners, with height counted from the resting line. */
const TRACE: [number, number][] = [
  // Reaches past both ends, so the beat joins the resting line cleanly.
  [-4, 0],
  [2, 0],
  // The small bump before the beat.
  [4, 2],
  [6, 3],
  [8, 2],
  [10, 0],
  [13, 0],
  // The spike.
  [14.5, -2],
  [18, 15],
  [22, -5],
  [24, 0],
  [27, 0],
  // The rounded bump after it.
  [29.5, 3],
  [32.5, 5],
  [35.5, 3],
  [38, 0],
  [44, 0],
];

/** Width of the beat, in cells. */
export const BEAT_COLUMNS = 40;
/** Column of the top of the spike. */
export const SPIKE_COLUMN = 18;
const TOP = 17;
const BOTTOM = -7;

/** Half the thickness of the line, in cells. */
const LINE = 0.8;
/** Width of the clear outline around the line, in cells. */
const OUTLINE = 1.4;

export type Cell = {
  /** Rows above the resting line. */
  height: number;
  /** Part of the line, rather than the clear outline around it. */
  lit: boolean;
};

function distanceToTrace(x: number, y: number) {
  let nearest = Infinity;
  for (let i = 1; i < TRACE.length; i++) {
    const [ax, ay] = TRACE[i - 1];
    const [bx, by] = TRACE[i];
    const dx = bx - ax;
    const dy = by - ay;
    const along = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
    const t = Math.min(1, Math.max(0, along));
    nearest = Math.min(nearest, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return nearest;
}

function cellsAt(column: number): Cell[] {
  const cells: Cell[] = [];
  for (let height = BOTTOM; height <= TOP; height++) {
    // Half a cell up, so the resting line is two dots thick.
    const d = distanceToTrace(column + 0.5, height + 0.5);
    if (d <= LINE + OUTLINE) cells.push({ height, lit: d <= LINE });
  }
  return cells;
}

/** The cells of the beat, column by column. */
export function heartbeat(): Cell[][] {
  return Array.from({ length: BEAT_COLUMNS }, (_, column) => cellsAt(column));
}

/** The cells in one column of the resting line. */
export function restingLine(): Cell[] {
  return cellsAt(-2);
}
