// Two people, described as stick skeletons with thickness. Lengths are in
// grid cells, x points the way they run and y points up from the ground.

/** A limb: a line from one point to another, with a radius at each end. */
export type Limb = [
  ax: number,
  ay: number,
  bx: number,
  by: number,
  ra: number,
  rb: number,
];

export type Runner = {
  leg: number;
  torso: number;
  arm: number;
  /** Forward lean, in radians. */
  lean: number;
  /** How far the thighs and upper arms swing each way, in radians. */
  stride: number;
  armSwing: number;
  /** How far the heel kicks up behind, in radians. */
  kick: number;
  /** Height of the hop between steps. */
  bounce: number;
  /** Full strides (two steps) per second. */
  cadence: number;
  thigh: number;
  shin: number;
  armWidth: number;
  chest: number;
  hips: number;
  neck: number;
  head: number;
  hair: "ponytail" | "cap";
  skirt?: boolean;
};

export const RUNNERS: Runner[] = [
  // Tall and slim with a long ponytail and a skirt, in long floating strides.
  {
    leg: 11,
    torso: 5.8,
    arm: 7.4,
    lean: 0.14,
    stride: 0.7,
    armSwing: 0.9,
    kick: 1.6,
    bounce: 1.2,
    cadence: 1.2,
    thigh: 0.75,
    shin: 0.6,
    armWidth: 0.55,
    chest: 1.1,
    hips: 0.9,
    neck: 0.7,
    head: 2.2,
    hair: "ponytail",
    skirt: true,
  },
  // Short and round in a cap, with quick, low steps.
  {
    leg: 7.6,
    torso: 5.6,
    arm: 7,
    lean: 0.02,
    stride: 0.62,
    armSwing: 0.75,
    kick: 1.3,
    bounce: 0.5,
    cadence: 1.55,
    thigh: 1.2,
    shin: 0.85,
    armWidth: 0.8,
    chest: 2.3,
    hips: 3.2,
    neck: 0.4,
    head: 2.2,
    hair: "cap",
  },
];

/** The limbs of a runner at one point in their step; phase is in radians. */
export function pose(r: Runner, phase: number): Limb[] {
  const limbs: Limb[] = [];
  const bone = r.leg / 2;

  // Each leg is worked out from the hip down, then the body is set at the
  // height that keeps the lower foot on the ground.
  const legs = [phase, phase + Math.PI].map((p) => {
    const hip = r.stride * Math.sin(p) + 0.18;
    // The knee folds while the leg comes forward and is nearly straight while
    // it pushes back.
    const knee = hip - 0.22 - r.kick * Math.max(0, Math.cos(p + 0.45)) ** 1.3;
    const kx = Math.sin(hip) * bone;
    const ky = -Math.cos(hip) * bone;
    const ax = kx + Math.sin(knee) * bone;
    const ay = ky - Math.cos(knee) * bone;
    const toe = knee + 1.35;
    return {
      kx,
      ky,
      ax,
      ay,
      tx: ax + Math.sin(toe) * 1.8,
      ty: ay - Math.cos(toe) * 1.8,
    };
  });
  const lowest = Math.min(...legs.flatMap((l) => [l.ay, l.ty]));
  // Whole rows only, so the head and body keep their shape from pose to pose.
  const hipY = Math.round(r.shin - lowest + r.bounce * Math.sin(phase) ** 2);

  for (const l of legs) {
    limbs.push([0, hipY, l.kx, hipY + l.ky, r.thigh * 1.15, r.thigh * 0.85]);
    limbs.push([l.kx, hipY + l.ky, l.ax, hipY + l.ay, r.thigh * 0.85, r.shin]);
    limbs.push([l.ax, hipY + l.ay, l.tx, hipY + l.ty, r.shin, r.shin * 0.85]);
  }

  const upX = Math.sin(r.lean);
  const upY = Math.cos(r.lean);
  const shoulderX = upX * (r.torso - r.chest);
  const shoulderY = hipY + upY * (r.torso - r.chest);
  limbs.push([0, hipY + r.hips * 0.4, shoulderX, shoulderY, r.hips, r.chest]);
  if (r.skirt) {
    limbs.push([0, hipY + 1.2, -0.4, hipY - 2, r.hips, 2.6]);
  }

  // Each arm swings with the leg on the other side.
  for (const p of [phase, phase + Math.PI]) {
    const upper = r.armSwing * Math.sin(p) - 0.2;
    const lower = upper + 1.6;
    const ex = shoulderX + (Math.sin(upper) * r.arm) / 2;
    const ey = shoulderY - (Math.cos(upper) * r.arm) / 2;
    const hx = ex + (Math.sin(lower) * r.arm) / 2;
    const hy = ey - (Math.cos(lower) * r.arm) / 2;
    limbs.push([shoulderX, shoulderY, ex, ey, r.armWidth, r.armWidth]);
    limbs.push([ex, ey, hx, hy, r.armWidth, r.armWidth]);
  }

  const neckX = upX * r.torso;
  const neckY = hipY + upY * r.torso;
  // Centered on a dot, which gives the rounded head an even shape.
  const headX = Math.floor(neckX + upX * (r.head + r.neck) + 0.4) + 0.5;
  const headY = Math.floor(neckY + upY * (r.head + r.neck)) + 0.5;
  limbs.push([neckX, neckY - 0.5, headX, headY, 0.6, 0.6]);
  limbs.push([headX, headY, headX, headY, r.head, r.head]);
  if (r.hair === "ponytail") {
    // Swings up and down once per step, a little behind the body.
    const swing = 0.8 * Math.sin(2 * phase - 0.9);
    const rootX = headX - r.head;
    const rootY = headY + 0.8;
    const midX = rootX - 2.2;
    const midY = rootY + swing * 0.5;
    limbs.push([rootX, rootY, midX, midY, 0.5, 1]);
    limbs.push([midX, midY, midX - 2, midY - 2.6 + swing * 1.6, 1, 0.4]);
  } else {
    // The brim, one row above the middle of the head.
    const brimY = headY + 1;
    limbs.push([headX, brimY, headX + r.head + 1.5, brimY, 0.4, 0.4]);
  }
  return limbs;
}

/** Distance from a point to the edge of the limbs; negative is inside. */
export function distance(limbs: Limb[], x: number, y: number) {
  let nearest = Infinity;
  for (const [ax, ay, bx, by, ra, rb] of limbs) {
    const dx = bx - ax;
    const dy = by - ay;
    const length = dx * dx + dy * dy;
    const t = length
      ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / length))
      : 0;
    const d =
      Math.hypot(x - ax - dx * t, y - ay - dy * t) - (ra + (rb - ra) * t);
    if (d < nearest) nearest = d;
  }
  return nearest;
}
