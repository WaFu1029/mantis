// One heartbeat for the home hero, worked out once as cells on the dot grid.

/** The trace as [column, height] corners, with height counted from the resting line. */
const TRACE: [number, number][] = [
  [0, 0],
  [26, 0],
  // The small bump before the beat.
  [28, 2],
  [30, 3],
  [32, 2],
  [34, 0],
  [37, 0],
  // The spike.
  [38.5, -2],
  [42, 15],
  [46, -5],
  [48, 0],
  [51, 0],
  // The rounded bump after it.
  [53.5, 3],
  [56.5, 5],
  [59.5, 3],
  [62, 0],
  [68, 0],
];

/** Length of the trace, in cells. */
export const BEAT_COLUMNS = 68;
/** Column of the top of the spike. */
export const SPIKE_COLUMN = 42;
const TOP = 17;
const BOTTOM = -7;

/** The trace fades in over this many columns, which gives it a tail. */
const TAIL = 24;
/** Half the thickness of the line, in cells. */
const LINE = 0.8;
/** Width of the clear outline around the line, in cells. */
const OUTLINE = 1.4;

export type Cell = {
  column: number;
  /** Rows above the resting line. */
  height: number;
  lit: boolean;
  /** From 0 at the end of the tail to 1. */
  strength: number;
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

/** Every cell the heartbeat covers, including the clear outline. */
export function heartbeat(): Cell[] {
  const cells: Cell[] = [];
  for (let column = 0; column < BEAT_COLUMNS; column++) {
    for (let height = BOTTOM; height <= TOP; height++) {
      // Half a cell up, so the resting line is two dots thick.
      const d = distanceToTrace(column + 0.5, height + 0.5);
      if (d > LINE + OUTLINE) continue;
      cells.push({
        column,
        height,
        lit: d <= LINE,
        strength: Math.min(1, (column + 0.5) / TAIL),
      });
    }
  }
  return cells;
}
