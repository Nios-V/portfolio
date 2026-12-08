import { smoothstep } from "@/components/octopus/paint";

export type Point = [number, number];

// Everything is drawn in this space; the renderer scales it to the character grid.
export const ART_WIDTH = 1376;
export const ART_HEIGHT = 768;

// Every arm starts here, under the head, so their bases meet in one place.
const ROOT: Point = [875, 362];

// Centerline of each arm, from where it leaves the body to its tip.
// prettier-ignore
const TRACES: Point[][] = [
  [[753, 269], [627, 206], [520, 161], [412, 134], [323, 170], [251, 206], [206, 179], [215, 161]],
  [[790, 315], [645, 270], [484, 250], [358, 250], [233, 300], [125, 350], [72, 330], [80, 252], [150, 260]],
  [[806, 376], [681, 430], [538, 448], [394, 439], [287, 466], [242, 511], [269, 529]],
  [[842, 412], [753, 484], [645, 529], [520, 565], [448, 609], [439, 663], [502, 672]],
  [[920, 410], [966, 475], [1010, 525], [1040, 560], [1050, 600], [1000, 620], [904, 609], [856, 595], [753, 576], [664, 598], [618, 643], [608, 676]],
  [[878, 448], [842, 538], [815, 627], [824, 690], [860, 726], [887, 690]],
  [[960, 395], [1040, 480], [1100, 560], [1130, 620], [1172, 668], [1213, 681], [1238, 650], [1225, 625], [1203, 628]],
  [[950, 395], [1075, 432], [1183, 450], [1254, 485], [1295, 540], [1290, 600], [1254, 591]],
];

// Radius of each arm at its base, in pixels.
const WIDTHS = [36, 42, 40, 40, 32, 40, 38, 36];

// Back to front. The first one goes behind the body, the rest over its lower edge.
export const DRAW_ORDER = [4, 7, 6, 5, 3, 2, 1, 0];

// Each arm is a chain of this many joints.
export const BONES = 128;

export type Arm = {
  // Where each joint is when the arm is at rest.
  restX: Float32Array;
  restY: Float32Array;
  // Where each joint is in the current frame.
  x: Float32Array;
  y: Float32Array;
  length: number;
  width: number;
  // Which side the tip curls to: the suckers go on that side.
  side: 1 | -1;
  // Each arm moves with its own speed, timing and strength, so they never move together.
  speed: number;
  phase: number;
  amplitude: number;
};

// Catmull-Rom curve: a smooth curve that passes through every traced point.
function smoothCurve(points: Point[]): Point[] {
  const curve: Point[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    for (let k = 0; k < 20; k++) {
      const t = k / 20;
      const t2 = t * t;
      const t3 = t2 * t;
      const at = (a: 0 | 1) =>
        0.5 *
        (2 * p1[a] +
          (p2[a] - p0[a]) * t +
          (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 +
          (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3);
      curve.push([at(0), at(1)]);
    }
  }
  curve.push(points[points.length - 1]);
  return curve;
}

// Places BONES joints along the curve, all at the same distance from each other.
function evenJoints(curve: Point[]) {
  const distance = [0];
  for (let i = 1; i < curve.length; i++) {
    const [x0, y0] = curve[i - 1];
    const [x1, y1] = curve[i];
    distance.push(distance[i - 1] + Math.hypot(x1 - x0, y1 - y0));
  }
  const length = distance[distance.length - 1];
  const xs = new Float32Array(BONES);
  const ys = new Float32Array(BONES);
  for (let b = 0, j = 0; b < BONES; b++) {
    const target = (b / (BONES - 1)) * length;
    while (j < curve.length - 2 && distance[j + 1] < target) j++;
    const k = (target - distance[j]) / (distance[j + 1] - distance[j] || 1);
    xs[b] = curve[j][0] + (curve[j + 1][0] - curve[j][0]) * k;
    ys[b] = curve[j][1] + (curve[j + 1][1] - curve[j][1]) * k;
  }
  return { xs, ys, length };
}

// Builds an arm whose rest pose follows the given points. `seed` gives each arm its own
// speed, timing and strength.
export function createArm(points: Point[], width: number, seed: number): Arm {
  const { xs, ys, length } = evenJoints(smoothCurve(points));
  // Add up how much the last part of the arm turns: the sign says which way the tip curls.
  let turn = 0;
  for (let b = Math.floor(BONES * 0.6); b < BONES - 2; b++) {
    const ax = xs[b + 1] - xs[b];
    const ay = ys[b + 1] - ys[b];
    const bx = xs[b + 2] - xs[b + 1];
    const by = ys[b + 2] - ys[b + 1];
    turn += ax * by - ay * bx;
  }
  return {
    restX: xs,
    restY: ys,
    x: Float32Array.from(xs),
    y: Float32Array.from(ys),
    length,
    width,
    side: turn > 0 ? 1 : -1,
    speed: 0.55 + ((seed * 0.37) % 0.5),
    phase: seed * 2.1,
    amplitude: 0.8 + ((seed * 0.53) % 0.5),
  };
}

export function createArms(): Arm[] {
  return TRACES.map((trace, i) => createArm([ROOT, ...trace], WIDTHS[i], i));
}

// Whip-like motion. Bends are added up joint by joint along the arm:
// - a bend born at the base that travels to the tip, getting stronger on the way (the whip);
// - the tip curling tighter and opening up again, in the direction it already curls;
// - a slow sway of the whole arm.
// Each joint starts where the previous one ends, so the arm can never come apart.
export function poseArms(arms: Arm[], time: number, strength: number) {
  const ds = 1 / (BONES - 1);
  for (const arm of arms) {
    const t = time * arm.speed;
    const amount = strength * arm.amplitude;
    let bend = 0;
    for (let b = 1; b < BONES; b++) {
      const s = b * ds; // 0 at the body, 1 at the tip
      const whip = 2.4 * s * Math.sin(2.2 * t + arm.phase - s * 9);
      const curl =
        arm.side * 3.2 * smoothstep(0.55, 1, s) * (0.3 + 0.7 * Math.sin(1.3 * t + arm.phase * 0.7));
      bend += (whip + curl) * ds * amount;
      const sway = 0.12 * amount * s ** 1.3 * Math.sin(t + arm.phase - s * 2);
      const cos = Math.cos(bend + sway);
      const sin = Math.sin(bend + sway);
      const dx = arm.restX[b] - arm.restX[b - 1];
      const dy = arm.restY[b] - arm.restY[b - 1];
      arm.x[b] = arm.x[b - 1] + cos * dx - sin * dy;
      arm.y[b] = arm.y[b - 1] + sin * dx + cos * dy;
    }
  }
}
