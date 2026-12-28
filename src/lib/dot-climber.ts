import type { Limb } from "@/lib/dot-runners";

// Someone climbing a cliff, seen from the side with the cliff on the right.
// Built from the same kind of limbs as the hero's runners. Lengths are in grid
// cells, x points at the cliff and y points up. The climber stays put while the
// cliff slides down, so a hand or foot on a hold slides down with it.

/** Poses in one full cycle, in which each hand and foot moves up once. */
export const POSES = 10;
/** Rows the cliff slides down per pose. Whole, so its dots stay on the grid. */
export const ROWS_PER_POSE = 2;
/** The pose for visitors who prefer reduced motion: one arm reaching up. */
export const STILL_POSE = 1;

/** Rows between holds. A cycle passes two, one for each side of the body. */
const HOLD_SPACING = (POSES * ROWS_PER_POSE) / 2;
/** Poses a hand or foot stays on its hold. It is in the air for the others. */
const PLANTED = 8;

const THIGH = 10.6;
const UPPER_ARM = 8.2;
const TORSO = 11;
/** Distance from the hips to the cliff. */
const GAP = 9;
/** Where a hand and a foot take a new hold, measured from the hips. These are
    a whole number of holds apart, so the feet use the holds the hands did. */
const HAND_TOP = 25;
const FOOT_TOP = HAND_TOP - 3 * HOLD_SPACING;

/** How far the cliff sticks out at a row, in cells. Rows count up from the
    hips in the first pose. */
export function cliff(row: number) {
  const rock =
    2.2 * Math.sin(row / 17) + 1.3 * Math.sin(row / 7.3 + 1) + ledge(row);
  const above = row - (HAND_TOP % HOLD_SPACING);
  const intoHold = ((above % HOLD_SPACING) + HOLD_SPACING) % HOLD_SPACING;
  // A hold is two rows deep, with its flat top where the hands and feet go.
  const hold = intoHold >= HOLD_SPACING - 2 ? 2 : 0;
  return Math.round(rock) + hold;
}

/** Blocky steps in the rock, so its face doesn't look like a smooth wave. */
function ledge(row: number) {
  return ((Math.floor(row / 5) * 7) % 3) * 0.8;
}

/** Size of the cliff's dots, from 0 to 1, in slanted slabs of rock. */
export function rock(depth: number, row: number) {
  const slab = Math.floor((row + depth * 0.7) / 9) * 5;
  const face = Math.floor((depth - row * 0.35) / 11) * 3;
  return 1 - ((((slab + face) % 4) + 4) % 4) * 0.11;
}

/** Bends a two-part limb so that it ends at a point. */
function bend(
  x: number,
  y: number,
  toX: number,
  toY: number,
  bone: number,
  side: 1 | -1,
  width: number,
): Limb[] {
  const reach = Math.hypot(toX - x, toY - y);
  const length = Math.min(reach, bone * 2 - 0.1);
  const ux = (toX - x) / reach;
  const uy = (toY - y) / reach;
  const out = Math.sqrt(bone ** 2 - (length / 2) ** 2) * side;
  const jointX = x + (ux * length) / 2 - uy * out;
  const jointY = y + (uy * length) / 2 + ux * out;
  return [
    [x, y, jointX, jointY, width * 1.2, width],
    [jointX, jointY, x + ux * length, y + uy * length, width, width * 0.9],
  ];
}

/** Where a hand or foot is: on its hold, or swinging up to the next one. */
function contact(step: number, offset: number, top: number) {
  const pose = (((step + offset) % POSES) + POSES) % POSES;
  const slid = (planted: number) => top - planted * ROWS_PER_POSE;
  const onCliff = (y: number) => -cliff(Math.round(y) + step * ROWS_PER_POSE);
  if (pose < PLANTED) {
    const y = slid(pose);
    return { x: onCliff(y), y };
  }
  const lowest = slid(PLANTED - 1);
  const progress = (pose - PLANTED + 1) / (POSES - PLANTED + 1);
  const y = lowest + (top - lowest) * progress;
  return { x: onCliff(y) - 2.5, y };
}

/**
 * The climber after a number of poses, as layers from front to back. Each layer
 * gets its own outline, which keeps the arms and legs apart from the body. The
 * origin is at the hips' height, on the line that cliff() measures from.
 */
export function climber(step: number): Limb[][] {
  const half = POSES / 2;
  // The body rises a row with each pull.
  const pull = ((step % half) + half) % half;
  const hipY = pull > 0 && pull < 4 ? 1 : 0;
  // Follows the cliff loosely, a whole cell at a time.
  const center = step * ROWS_PER_POSE;
  const hipX = -GAP - Math.round(2.2 * Math.sin((center + 4) / 17) + 0.8);
  const shoulderX = hipX + 2;
  const shoulderY = hipY + TORSO;

  // The right hand moves together with the left foot, and the other way round.
  const [near, far] = [0, half].map((offset) => {
    const hand = contact(step, offset, HAND_TOP);
    const foot = contact(step, offset + half, FOOT_TOP);
    return { hand, foot };
  });
  const arm = ({ hand }: typeof near) =>
    bend(shoulderX, shoulderY - 1, hand.x - 0.5, hand.y + 0.8, UPPER_ARM, -1, 0.95);
  const leg = ({ foot }: typeof near): Limb[] => [
    ...bend(hipX, hipY, foot.x - 2, foot.y + 2, THIGH, 1, 1.25),
    [foot.x - 2.2, foot.y + 1.6, foot.x + 0.4, foot.y + 1.3, 1, 0.9],
  ];

  const headX = shoulderX - 1;
  const headY = shoulderY + 5;
  const swing = pull < 2 ? 0.8 : 0;
  const body: Limb[] = [
    [hipX, hipY, shoulderX, shoulderY - 1.5, 2, 2.2],
    [shoulderX, shoulderY, headX, headY, 0.9, 0.9],
    [headX, headY, headX, headY, 2.9, 2.9],
    // A ponytail, hanging away from the cliff.
    [headX - 2.6, headY + 0.8, headX - 5 - swing, headY - 1, 0.7, 1.1],
    [headX - 5 - swing, headY - 1, headX - 5.5, headY - 4, 1.1, 0.5],
  ];
  return [arm(near), [...leg(near), ...body], arm(far), leg(far)];
}
