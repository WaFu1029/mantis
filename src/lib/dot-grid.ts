// The dot grid in the home hero, the footer and the Vision chart, shared by the
// still background and what is drawn on top of it. The hero rounds its height to
// PITCH and the footer sizes its rows and letters by it, so change them together.

/** Size of one grid cell, in px. */
export const PITCH = 8;
/** Dots grow over this many rows, then stay at the largest size. */
export const GROWING_ROWS = 22;
const MIN_RADIUS = 0.4;
/** Under half a cell, so the color behind always shows between the dots. */
export const MAX_RADIUS = 3.2;

/** Radius of the background dots in a row, counted from the top of the grid. */
export function rowRadius(row: number) {
  const growth = Math.min(1, row / (GROWING_ROWS - 1));
  return MIN_RADIUS + (MAX_RADIUS - MIN_RADIUS) * growth;
}
