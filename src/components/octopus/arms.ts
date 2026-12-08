import { fillCircle, gray, hash, smoothstep } from "@/components/octopus/paint";
import { BONES, type Arm } from "@/components/octopus/skeleton";

// The arm is drawn as strips running its whole length. A strip lies between two offsets
// across the arm (-1 = top edge, 0 = center line, 1 = sucker edge), which can change along
// the arm, plus some extra pixels on both sides.
type Offset = (joint: number) => number;
const fixed =
  (value: number): Offset =>
  () =>
    value;

// Draws one arm: a thick tube that tapers to the tip, with a lighter underside full of
// suckers. Near the body it is plain (no rim, suckers or pale underside), so the arms melt
// into each other and into the head; those details fade in once the arm is out of the body.
// The arm also casts soft shadows on whatever is already drawn on the same canvas.
export function drawArm(
  ctx: CanvasRenderingContext2D,
  arm: Arm,
  isNearBody: (x: number, y: number) => boolean,
) {
  const { x, y, side, length, width } = arm;
  const last = BONES - 1;
  const step = length / last; // distance between two joints
  const nx = new Float32Array(BONES);
  const ny = new Float32Array(BONES);
  const radius = new Float32Array(BONES);
  for (let b = 0; b < BONES; b++) {
    // direction across the arm, pointing to the sucker side
    const tx = x[Math.min(last, b + 1)] - x[Math.max(0, b - 1)];
    const ty = y[Math.min(last, b + 1)] - y[Math.max(0, b - 1)];
    const size = Math.hypot(tx, ty) || 1;
    nx[b] = (-ty / size) * side;
    ny[b] = (tx / size) * side;
    // tapers to the tip, with an extra swell at the base
    const s = b / last;
    radius[b] = width * (1 - 0.84 * s ** 1.25) * (1 + 0.45 * Math.exp(-s / 0.07));
  }

  // The first joint whose sucker spot is clear of the body. It is checked every frame, so the
  // suckers keep away from the body even when the arm moves close to it.
  let free = BONES;
  for (let b = Math.ceil(90 / step); b < BONES; b++) {
    const o = 0.5 * radius[b];
    if (!isNearBody(x[b] + nx[b] * o, y[b] + ny[b] * o)) {
      free = b;
      break;
    }
  }
  // 0 until the arm is out of the body, then fades in to 1 over 12 joints.
  const detail = new Float32Array(BONES);
  for (let b = 0; b < BONES; b++) detail[b] = smoothstep(free, free + 12, b);

  const strip = (from: Offset, to: Offset, extra: Offset, fill: string) => {
    ctx.beginPath();
    for (let b = 0; b < BONES; b++) {
      const o = from(b) * radius[b] - extra(b);
      ctx.lineTo(x[b] + nx[b] * o, y[b] + ny[b] * o);
    }
    for (let b = last; b >= 0; b--) {
      const o = to(b) * radius[b] + extra(b);
      ctx.lineTo(x[b] + nx[b] * o, y[b] + ny[b] * o);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };

  // Shadows. "source-atop" only darkens what is already drawn, never the empty background.
  // They grow in along the arm (`from` px out, over the next `over` px), so there are none
  // where all the arms meet.
  const along = (from: number, over: number) => (b: number) =>
    Math.min(1, Math.max(0, (b * step - from) / over));
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  const crease = along(40, 50); // a thin crease along the edge, almost to where the arms meet
  strip(fixed(-1), fixed(1), (b) => 9 * crease(b), "rgba(0,0,0,0.3)");
  strip(fixed(-1), fixed(1), (b) => 4 * crease(b), "rgba(0,0,0,0.35)");
  const wide = along(110, 130); // a wide soft shadow, further out where arms cross
  for (const spread of [16, 9]) {
    strip(
      (b) => -wide(b),
      wide,
      (b) => spread * wide(b),
      "rgba(0,0,0,0.18)",
    );
  }
  ctx.restore();

  // The arm itself, from the outside in.
  strip(fixed(-1), fixed(1), (b) => 2 * detail[b], gray(0.1)); // dark rim
  fillCircle(ctx, x[last], y[last], radius[last] + 2, gray(0.1));
  strip(fixed(-1), fixed(1), fixed(0), gray(0.37)); // skin, the same tone as the head
  fillCircle(ctx, x[last], y[last], radius[last], gray(0.37));
  strip(fixed(-1), (b) => -1 + 0.5 * detail[b], fixed(0), gray(0.3)); // shaded top edge
  strip(
    (b) => -0.5 - 0.12 * detail[b],
    (b) => -0.5 + 0.12 * detail[b],
    fixed(0),
    gray(0.47),
  ); // highlight
  strip((b) => 1 - detail[b], fixed(1), fixed(0), gray(0.55)); // pale underside

  // Suckers: rings along the underside, closer together toward the tip, small where they
  // start and full size further out.
  let sinceLast = 0;
  for (let b = 2; b < BONES - 3; b++) {
    sinceLast += step;
    if (sinceLast < radius[b] * 0.9 + 1.5 || detail[b] === 0) continue;
    sinceLast = 0;
    const o = 0.5 * radius[b];
    const size = Math.max(1.2, radius[b] * 0.42 * (0.45 + 0.55 * detail[b]));
    fillCircle(ctx, x[b] + nx[b] * o, y[b] + ny[b] * o, size, gray(0.14));
    fillCircle(ctx, x[b] + nx[b] * o, y[b] + ny[b] * o, size * 0.55, gray(0.58));
  }

  // Speckles on the top skin, always at the same spots of each arm.
  for (let n = 0; n < length / 14; n++) {
    const b = Math.floor(hash(n + width * 31) * (BONES - 10)) + 2;
    const o = -(0.15 + 0.6 * hash(n * 7 + width)) * radius[b];
    const light = hash(n * 3) > 0.5 ? 0.55 : 0.16;
    fillCircle(ctx, x[b] + nx[b] * o, y[b] + ny[b] * o, 1.2 + 2 * hash(n * 13), gray(light));
  }
}
