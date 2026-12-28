import {
  CURVE_AGGREGATE,
  CURVE_CHAOS,
  CURVE_ROUTINE,
  CURVE_STEP,
} from "@/lib/vision-curves";
import { GROWING_ROWS, PITCH, rowRadius } from "@/lib/dot-grid";

// The Vision chart, drawn on the same kind of dot grid as the hero: the trace
// is a line of lit dots, and the dots under it shrink away with depth.

// Width of the chart in curve units, and how far it pans while scrolling. The
// traces themselves are 3000 wide.
const WINDOW = 1000;
const TRAVEL = 2000;
// Where each morph happens within the pinned scroll. Outside these ranges only
// the pan moves, so every phase gets read before it changes.
const MORPH_ONE = [0.24, 0.38];
const MORPH_TWO = [0.62, 0.76];

// Vertical fit: the curve value that sits at CENTER (a share of the height),
// and how many curve units fill the whole height.
const MIDDLE = 105;
const CENTER = 0.4;
const UNITS = 190;
// Stretches the chaos trace around its mean, so its spikes span enough rows to
// look wild on a coarse grid.
const CHAOS_MEAN = 101;
const CHAOS_GAIN = 1.8;

const LINE = "#3763c8";
/** Nearly touching, so the blue holds up against the near-black. */
const LINE_RADIUS = 3.9;
const FILL = "#f4b6e4";
const EMPTY = "rgba(245,245,247,0.22)";
const EMPTY_RADIUS = 0.9;

// Flat, then a smooth transition, then flat again.
function ramp(progress: number, [from, to]: number[]) {
  const t = Math.min(1, Math.max(0, (progress - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/** Which shape the trace is closest to: 0 aggregate, 1 routine, 2 chaos. */
export function phaseAt(progress: number) {
  return [MORPH_ONE, MORPH_TWO].filter(
    ([from, to]) => progress >= (from + to) / 2,
  ).length;
}

/**
 * The grid row the trace crosses in each column. Aggregate -> routine -> chaos:
 * the second blend runs on the result of the first, so each phase holds before
 * the next one takes over.
 */
export function traceRows(progress: number, columns: number, rows: number) {
  const toRoutine = ramp(progress, MORPH_ONE);
  const toChaos = ramp(progress, MORPH_TWO);
  const unitsPerColumn = WINDOW / columns;
  // Pan by whole columns, so a shape keeps its dots as it moves.
  const pan = Math.round((progress * TRAVEL) / unitsPerColumn);

  return Array.from({ length: columns }, (_, column) => {
    const i = Math.min(
      CURVE_AGGREGATE.length - 1,
      Math.round(((pan + column) * unitsPerColumn) / CURVE_STEP),
    );
    const settled =
      CURVE_AGGREGATE[i] + (CURVE_ROUTINE[i] - CURVE_AGGREGATE[i]) * toRoutine;
    const chaos = CHAOS_MEAN + (CURVE_CHAOS[i] - CHAOS_MEAN) * CHAOS_GAIN;
    const value = settled + (chaos - settled) * toChaos;
    const row = Math.round((CENTER + (value - MIDDLE) / UNITS) * rows);
    return Math.min(rows - 1, Math.max(0, row));
  });
}

/** Columns and rows that fill a box edge to edge, with cells close to PITCH. */
export function gridSize(width: number, height: number) {
  return {
    columns: Math.max(1, Math.round(width / PITCH)),
    rows: Math.max(1, Math.round(height / PITCH)),
  };
}

export function drawTrace(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  trace: number[],
  rows: number,
) {
  const cellWidth = width / trace.length;
  const cellHeight = height / rows;

  // One path per kind of dot, so the whole grid takes a couple dozen fills.
  const line = new Path2D();
  const empty = new Path2D();
  const fill = Array.from({ length: GROWING_ROWS }, () => new Path2D());

  trace.forEach((row, column) => {
    // Reach halfway to the neighbors, which keeps steep parts connected.
    const before = trace[column - 1] ?? row;
    const after = trace[column + 1] ?? row;
    const top = Math.min(row, Math.ceil((row + Math.min(before, after)) / 2));
    const bottom = Math.max(
      row,
      Math.floor((row + Math.max(before, after)) / 2),
    );
    const x = (column + 0.5) * cellWidth;

    for (let r = 0; r < rows; r++) {
      const y = (r + 0.5) * cellHeight;
      const depth = r - bottom;
      let path = empty;
      let radius = EMPTY_RADIUS;
      if (r >= top && r <= bottom) {
        path = line;
        radius = LINE_RADIUS;
      } else if (depth > 0 && depth < GROWING_ROWS) {
        const size = rowRadius(GROWING_ROWS - 1 - depth);
        if (size > EMPTY_RADIUS) {
          path = fill[depth];
          radius = size;
        }
      }
      path.moveTo(x + radius, y);
      path.arc(x, y, radius, 0, Math.PI * 2);
    }
  });

  context.clearRect(0, 0, width, height);
  context.fillStyle = EMPTY;
  context.fill(empty);
  context.fillStyle = FILL;
  fill.forEach((path) => context.fill(path));
  context.fillStyle = LINE;
  context.fill(line);
}
