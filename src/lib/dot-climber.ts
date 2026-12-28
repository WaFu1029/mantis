import type { Limb } from "@/lib/dot-runners";

// Someone climbing a cliff with two ice picks, seen from the side with the
// cliff on the right. Built from the same kind of limbs as the hero's runners.
// Lengths are in grid cells, x points at the cliff and y points up. The climber
// stays put while the cliff slides down, so a pick or a foot in the cliff
// slides down with it.

/** One move: an arm winds up, swings and bites, then she pulls herself up. The
    numbers are how far the cliff has slid by each pose. They are whole rows, so
    its dots stay on the grid. */
const PULL = [0, 0, 0, 3, 6, 8];
const MOVE = PULL.length;
const RISE = PULL[MOVE - 1];
/** The pose for visitors who prefer reduced motion: a pick has just bitten. */
export const STILL_POSE = 2;

const TORSO = 11;
const THIGH = 12.6;
const UPPER_ARM = 8.2;
/** Distance from the hips to the cliff. */
const GAP = 13;
/** Highest point a hand and a foot get to, measured from the hips. */
const HAND_TOP = 24;
const FOOT_TOP = -7;
/** From the hand to the cliff, and up to where the pick goes in. */
const HAND_GAP = 6;
const PICK_HEIGHT = 3;

/** Rows the cliff has slid down after a number of poses. */
export function slide(step: number) {
  return Math.floor(step / MOVE) * RISE + PULL[step % MOVE];
}

/** How far the cliff sticks out at a row, in cells. Rows count up from the
    hips in the first pose. */
export function cliff(row: number) {
  // Blocky steps in the rock, so its face doesn't look like a smooth wave.
  const ledge = ((((Math.floor(row / 5) * 7) % 3) + 3) % 3) * 0.8;
  return Math.round(
    1.8 * Math.sin(row / 17) + 0.9 * Math.sin(row / 7.3 + 1) + ledge,
  );
}

/** Size of the cliff's dots, from 0 to 1, in slanted slabs of rock. */
export function rock(depth: number, row: number) {
  const slab = Math.floor((row + depth * 0.7) / 9) * 5;
  const face = Math.floor((depth - row * 0.35) / 11) * 3;
  return 1 - ((((slab + face) % 4) + 4) % 4) * 0.11;
}

/** A two-part limb that ends at a point. The joint sticks out to one side, by
    no more than a limit, as if the limb also turned toward the viewer. */
function bend(
  [x, y]: number[],
  [toX, toY]: number[],
  bone: number,
  side: 1 | -1,
  limit: number,
  width: number,
): Limb[] {
  const reach = Math.hypot(toX - x, toY - y);
  const out =
    side *
    Math.min(limit, Math.sqrt(Math.max(0, bone ** 2 - (reach / 2) ** 2)));
  const jointX = (x + toX) / 2 - ((toY - y) / reach) * out;
  const jointY = (y + toY) / 2 + ((toX - x) / reach) * out;
  return [
    [x, y, jointX, jointY, width * 1.15, width],
    [jointX, jointY, toX, toY, width, width * 0.9],
  ];
}

/** An ice pick held at the bottom of its shaft, tilted by an angle.
    Below zero tilts it toward the cliff. */
function icePick([x, y]: number[], tilt: number): Limb[] {
  const at = (px: number, py: number) => [
    x + px * Math.cos(tilt) - py * Math.sin(tilt),
    y + px * Math.sin(tilt) + py * Math.cos(tilt),
  ];
  const line = (from: number[], to: number[], a: number, b: number) =>
    [...from, ...to, a, b] as Limb;
  const top = at(0, 8);
  const bow = at(3, 7.8);
  return [
    line(at(0, -1.5), top, 0.6, 0.6),
    // The curved head: a stub at the back and the long pick in front.
    line(at(-2.6, 7.2), top, 0.6, 0.9),
    line(top, bow, 0.9, 0.8),
    line(bow, at(5, 6), 0.8, 0.6),
  ];
}

/**
 * The climber after a number of poses, with the origin at the hips' height on
 * the line that cliff() measures from. The leg on her far side comes apart from
 * the rest, so that the near one can be outlined where it crosses in front.
 */
export function climber(
  step: number,
): Record<"body" | "farLeg" | "picks", Limb[]> {
  const pose = step % MOVE;
  const slid = slide(step);
  // Edge of the cliff next to a height, once the cliff has slid.
  const wall = (y: number) => -cliff(Math.round(y) + slid);

  // Follows the cliff loosely, a whole cell at a time, and leans in to pull.
  const hipX = -GAP - Math.round(1.8 * Math.sin((slid + 4) / 17) + 0.8);
  const shoulderX = hipX - 4 + (pose >= 3 ? 1 : 0);
  const body: Limb[] = [[hipX, 0, shoulderX, TORSO - 1.5, 2, 2.1]];
  const farLeg: Limb[] = [];
  const picks: Limb[] = [];

  for (const side of [0, 1]) {
    // Each side makes every other move: its pick swings and its foot steps up.
    // For the rest of the time both are planted.
    const moves = Math.floor(step / MOVE) % 2 === side;
    const dropped = moves ? PULL[pose] : RISE + PULL[pose];
    const swinging = moves && pose < 2;

    let hand = [0, HAND_TOP - dropped];
    hand[0] = wall(hand[1] + PICK_HEIGHT) - HAND_GAP;
    let tilt = -0.6;
    if (swinging) {
      hand =
        pose === 0
          ? [hand[0] - 2.5, hand[1] - 4]
          : [hand[0] - 2.5, hand[1] - 0.5];
      tilt = pose === 0 ? 0.5 : -0.1;
    }
    body.push(...bend([shoulderX, TORSO - 1], hand, UPPER_ARM, -1, 3.6, 1));
    picks.push(...icePick(hand, tilt));
  }

  for (const [side, leg] of [farLeg, body].entries()) {
    const moves = Math.floor(step / MOVE) % 2 === 1 - side;
    const dropped = moves ? PULL[pose] : RISE + PULL[pose];
    const swinging = moves && pose < 2;
    const y = FOOT_TOP - dropped - (swinging ? (2 - pose) * 4.5 : 0);
    const toe = wall(y) - 0.5 - (swinging ? 3 : 0);
    leg.push(
      ...bend(
        [hipX, 0],
        [toe - 2.6, y + 1.6],
        THIGH,
        1,
        7 - dropped * 0.4,
        1.3,
      ),
      [toe - 3, y + 1, toe - 0.4, y + 1, 1, 0.8],
    );
  }

  // Centered on a dot, which gives the round head an even shape.
  const headX = shoulderX - 1;
  const headY = TORSO + 5;
  const swing = pose === 3 || pose === 4 ? 1 : 0;
  body.push(
    [shoulderX, TORSO - 1, headX, headY, 0.9, 0.9],
    [headX, headY, headX, headY, 3.35, 3.35],
    // A ponytail, hanging away from the cliff.
    [headX - 3, headY + 1, headX - 5.5 - swing, headY - 0.5, 0.6, 0.9],
    [headX - 5.5 - swing, headY - 0.5, headX - 6, headY - 4 + swing, 0.9, 0.5],
  );
  return { body, farLeg, picks };
}
