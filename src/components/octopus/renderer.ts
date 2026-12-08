import { drawArm } from "@/components/octopus/arms";
import { createBody, type Gaze } from "@/components/octopus/body";
import { toAscii } from "@/components/octopus/ascii";
import { CELL_ASPECT, PARTS_X, PARTS_Y } from "@/components/octopus/glyphs";
import { context } from "@/components/octopus/paint";
import {
  ART_HEIGHT,
  ART_WIDTH,
  createArms,
  DRAW_ORDER,
  poseArms,
} from "@/components/octopus/skeleton";

// How much the arms move (0 = still).
const MOTION = 1.2;

export type Renderer = {
  cols: number;
  rows: number;
  render: (time: number, gaze: Gaze) => string;
};

export function createRenderer(glyphs: string[], cols: number): Renderer {
  const cellW = ART_WIDTH / cols;
  const cellH = cellW / CELL_ASPECT;
  const rows = Math.floor(ART_HEIGHT / cellH);
  const arms = createArms();
  const body = createBody();

  // The octopus is painted on a hidden canvas where one pixel is one part of a character
  // (2 x 3 pixels per character). The front arms get a second canvas of their own, so the
  // shadows they cast can only fall on other arms, never on the body.
  const scene = document.createElement("canvas");
  scene.width = cols * PARTS_X;
  scene.height = rows * PARTS_Y;
  const armLayer = document.createElement("canvas");
  armLayer.width = scene.width;
  armLayer.height = scene.height;
  const sceneCtx = context(scene, { willReadFrequently: true });
  const armCtx = context(armLayer);

  function paint(time: number, gaze: Gaze) {
    poseArms(arms, time, MOTION);
    for (const ctx of [sceneCtx, armCtx]) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, scene.width, scene.height);
      // draw in the art's own space; this scales it down to the parts
      ctx.setTransform(PARTS_X / cellW, 0, 0, PARTS_Y / cellH, 0, 0);
    }
    const [back, ...front] = DRAW_ORDER;
    drawArm(sceneCtx, arms[back], body.isNear);
    sceneCtx.drawImage(body.layer, 0, 0);
    body.drawEye(sceneCtx, gaze);
    for (const a of front) drawArm(armCtx, arms[a], body.isNear);
    sceneCtx.setTransform(1, 0, 0, 1, 0, 0);
    sceneCtx.drawImage(armLayer, 0, 0);
  }

  function render(time: number, gaze: Gaze) {
    paint(time, gaze);
    const pixels = sceneCtx.getImageData(0, 0, scene.width, scene.height).data;
    return toAscii(pixels, cols, rows, glyphs);
  }

  return { cols, rows, render };
}
