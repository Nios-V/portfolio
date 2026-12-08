import { drawArm } from "@/components/octopus/arms";
import { toAscii } from "@/components/octopus/ascii";
import { CELL_ASPECT, PARTS_X, PARTS_Y } from "@/components/octopus/glyphs";
import { context } from "@/components/octopus/paint";
import { createArm, poseArms, type Arm, type Point } from "@/components/octopus/skeleton";

// The side tentacles are drawn in a space as tall as the hero's and as wide as the screen
// allows, so they keep their size whatever the screen's shape.
const HEIGHT = 768;
// How much the tentacles move (0 = still).
const MOTION = 1.1;
// How far, in radians, a tentacle can lean into the middle of the screen.
const CROSS = 1.1;

// Centerlines of the tentacles on the left edge (the right edge gets them mirrored).
// They start off screen, at the bottom or at the top, climb along the edge and curl at the tip.
// Back to front: two short ones peeking out behind, then two long ones.
// prettier-ignore
const LEFT: { points: Point[]; width: number; fromTop: boolean }[] = [
  {
    points: [[-100, 830], [-40, 720], [-5, 640], [15, 560], [55, 505], [105, 515], [115, 565], [80, 580]],
    width: 40,
    fromTop: false,
  },
  {
    points: [[-100, -60], [-40, 40], [-5, 110], [30, 165], [85, 170], [110, 125], [85, 100]],
    width: 38,
    fromTop: true,
  },
  {
    points: [[-50, 830], [15, 700], [55, 560], [65, 420], [50, 300], [85, 200], [155, 165], [200, 210], [180, 265], [135, 255]],
    width: 50,
    fromTop: false,
  },
  {
    points: [[-50, -60], [20, 70], [50, 190], [45, 300], [75, 390], [130, 415], [160, 370], [135, 335]],
    width: 44,
    fromTop: true,
  },
];

type Tentacle = {
  arm: Arm;
  base: Point;
  // Which way the tentacle rotates to lean toward the center of the screen.
  inward: number;
  // Which way it slides away to hide: down for the ones that come from the bottom.
  away: number;
  seed: number;
};

export type SideRenderer = {
  cols: number;
  rows: number;
  render: (time: number, scroll: number, reveal: number) => string;
};

export function createSideRenderer(
  glyphs: string[],
  cols: number,
  screenWidth: number,
  screenHeight: number,
): SideRenderer {
  const width = (HEIGHT * screenWidth) / screenHeight;
  const cellW = width / cols;
  const cellH = cellW / CELL_ASPECT;
  const rows = Math.ceil(HEIGHT / cellH);
  // On narrow screens the tentacles get smaller, so they don't cover the middle, but stay
  // almost as thick, so they still read as tentacles with few characters.
  const size = Math.min(1, Math.max(0.6, width / 1100));
  const thickness = Math.max(0.85, size);

  const tentacles: Tentacle[] = [];
  for (const edge of [-1, 1]) {
    LEFT.forEach(({ points, width: armWidth, fromTop }, i) => {
      // The shape shrinks the same in both directions, so the curl at the tip stays round,
      // keeping the tip at the same height. A straight stem from the original base, off
      // screen, keeps the tentacle reaching as far.
      const [baseX] = points[0];
      const tipY = points[points.length - 1][1];
      const shrunk = points.map(([x, y]): Point => [
        baseX + (x - baseX) * size,
        tipY + (y - tipY) * size,
      ]);
      const shape = size < 1 ? [points[0], ...shrunk] : points;
      const placed = shape.map(([x, y]): Point => [edge < 0 ? x : width - x, y]);
      const seed = i + (edge > 0 ? LEFT.length : 0);
      tentacles.push({
        arm: createArm(placed, armWidth * thickness, seed),
        base: placed[0],
        inward: -edge * (fromTop ? -1 : 1),
        away: fromTop ? -1 : 1,
        seed,
      });
    });
  }

  const scene = document.createElement("canvas");
  scene.width = cols * PARTS_X;
  scene.height = rows * PARTS_Y;
  const ctx = context(scene, { willReadFrequently: true });
  const noBody = () => false;

  // `reveal` goes from 0 (hidden past the screen's edge) to 1 (all the way in).
  function render(time: number, scroll: number, reveal: number) {
    // Scrolling pushes the motion forward, so the tentacles react to it.
    const t = time + scroll * 0.002;
    poseArms(
      tentacles.map((tentacle) => tentacle.arm),
      t,
      MOTION,
    );
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, scene.width, scene.height);
    for (const { arm, base, inward, away, seed } of tentacles) {
      // Often a tentacle leans far into the middle of the screen (less on phones, where the
      // middle is the text).
      const swing = Math.max(0, Math.sin(t * 0.3 + seed * 2.1)) ** 2;
      const lean = 0.1 + swing * CROSS * size;
      ctx.setTransform(PARTS_X / cellW, 0, 0, PARTS_Y / cellH, 0, 0);
      ctx.translate(0, away * (1 - reveal) * 420);
      ctx.translate(base[0], base[1]);
      ctx.rotate(lean * inward);
      ctx.translate(-base[0], -base[1]);
      drawArm(ctx, arm, noBody);
    }
    const pixels = ctx.getImageData(0, 0, scene.width, scene.height).data;
    return toAscii(pixels, cols, rows, glyphs);
  }

  return { cols, rows, render };
}
