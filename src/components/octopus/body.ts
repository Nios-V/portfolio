import { fillCircle, gray, hash } from "@/components/octopus/paint";
import { ART_HEIGHT, ART_WIDTH } from "@/components/octopus/skeleton";

type Point = [number, number];

// Outline of the head and mantle as one closed shape, clockwise from the front of the head.
// A smooth curve passes through these points, so the head is a bulge of the same body.
// prettier-ignore
const OUTLINE: Point[] = [
  [776, 262], [790, 212], [822, 178], [868, 166], [912, 176], [948, 186], [986, 160], [1046, 138],
  [1120, 130], [1196, 140], [1256, 176], [1294, 232], [1296, 292], [1266, 350], [1206, 392],
  [1126, 406], [1046, 396], [986, 372], [934, 382], [878, 394], [824, 372], [790, 322],
];

// Where the eye is, in the art's space.
export const EYE: Point = [872, 236];

// Where the eye looks (-1 to 1 on each axis, 0 is straight ahead) and how open it is
// (1 = open, 0 = closed).
export type Gaze = { x: number; y: number; open: number };

// How close to the body counts as "near" it, in pixels.
const NEAR = 30;

// A closed Catmull-Rom curve through the points, written as cubic Bézier segments.
function closedCurve(points: Point[]) {
  const path = new Path2D();
  const n = points.length;
  path.moveTo(points[0][0], points[0][1]);
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    path.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1],
    );
  }
  path.closePath();
  return path;
}

// A soft spot of light or shadow: full strength in the middle, fading out at `radius`.
function glow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  light: number,
  strength: number,
) {
  const n = Math.round(light * 255);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, `rgba(${n},${n},${n},${strength})`);
  gradient.addColorStop(1, `rgba(${n},${n},${n},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

// The eye is drawn on every frame, over the body, so it can look around and blink.
function drawEye(ctx: CanvasRenderingContext2D, gaze: Gaze) {
  const [x, y] = EYE;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 33, 31, 0, 0, Math.PI * 2);
  ctx.fillStyle = gray(0.12); // dark ring
  ctx.fill();
  ctx.clip(); // the rest stays inside the eye
  const iris = ctx.createRadialGradient(x - 8, y - 10, 0, x - 8, y - 10, 34);
  iris.addColorStop(0, gray(0.72));
  iris.addColorStop(1, gray(0.52));
  ctx.beginPath();
  ctx.ellipse(x, y, 28, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = iris;
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(x - 20 + gaze.x * 10, y - 5 + gaze.y * 8, 40, 9, 4); // horizontal slit pupil
  ctx.fillStyle = gray(0.06);
  ctx.fill();
  // The eyelid: skin that slides down from the top, with a dark edge.
  if (gaze.open < 1) {
    const top = y - 32;
    const edge = top + 66 * (1 - gaze.open);
    ctx.fillStyle = gray(0.3);
    ctx.fillRect(x - 34, top, 68, edge - top);
    ctx.fillStyle = gray(0.12);
    ctx.fillRect(x - 34, edge - 4, 68, 5);
  }
  ctx.restore();
}

export type Body = {
  // The body never moves, so it is painted once on its own canvas.
  layer: HTMLCanvasElement;
  // Whether a point is inside the body or close to its edge.
  isNear: (x: number, y: number) => boolean;
  drawEye: (ctx: CanvasRenderingContext2D, gaze: Gaze) => void;
};

export function createBody(): Body {
  const outline = closedCurve(OUTLINE);
  const layer = document.createElement("canvas");
  layer.width = ART_WIDTH;
  layer.height = ART_HEIGHT;
  const ctx = layer.getContext("2d");
  const hit = document.createElement("canvas").getContext("2d");
  if (!ctx || !hit) throw new Error("Canvas 2D is not available");

  ctx.lineWidth = 8;
  ctx.strokeStyle = gray(0.1);
  ctx.stroke(outline); // dark rim
  ctx.fillStyle = gray(0.27);
  ctx.fill(outline);

  // All the shading stays inside the outline and only uses soft spots, so there are no hard
  // edges that would make the head look like separate pieces.
  ctx.save();
  ctx.clip(outline);
  glow(ctx, 1060, 185, 260, 0.44, 0.9); // light on top of the mantle
  glow(ctx, 1230, 360, 200, 0.1, 0.55); // the mantle turns away from the light
  glow(ctx, 845, 215, 120, 0.48, 0.85); // light on the head
  glow(ctx, 945, 330, 90, 0.12, 0.45); // soft shadow where the head meets the mantle
  for (let k = 0; k < 240; k++) {
    const x = 700 + hash(k + 1) * 650;
    const y = 120 + hash(k * 3 + 1) * 320;
    if (Math.hypot(x - EYE[0], y - EYE[1]) < 46) continue;
    const size = hash(k * 5 + 1);
    const light = size > 0.85 ? 0.66 : size > 0.45 ? 0.44 : 0.12;
    fillCircle(ctx, x, y, 1.5 + size * 4, gray(light)); // speckles on the skin
  }
  glow(ctx, EYE[0], EYE[1], 62, 0.42, 0.9); // soft raised socket around the eye
  ctx.restore();

  hit.lineWidth = NEAR * 2;
  const isNear = (x: number, y: number) =>
    hit.isPointInPath(outline, x, y) || hit.isPointInStroke(outline, x, y);

  return { layer, isNear, drawEye };
}
