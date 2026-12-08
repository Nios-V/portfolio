import { drawArm } from "@/components/octopus/arms";
import { createBody } from "@/components/octopus/body";
import { CELL_ASPECT, LEVELS, PARTS_X, PARTS_Y } from "@/components/octopus/glyphs";
import { hash } from "@/components/octopus/paint";
import {
  ART_HEIGHT,
  ART_WIDTH,
  createArms,
  DRAW_ORDER,
  poseArms,
} from "@/components/octopus/skeleton";

// Brightness that counts as black and as white, and a curve between them: below 1 pushes
// mid tones to dense characters, above 1 to lighter, more varied ones.
const SHADOWS = 0.02;
const HIGHLIGHTS = 0.6;
const CONTRAST = 1.2;
// A tiny fixed noise on the brightness, so smooth gradients don't turn into visible rings.
const DITHER = 0.07;
// Brightness where each color tone starts (tone-0 is the darkest, tone-5 the lightest).
const TONE_STEPS = [0.18, 0.25, 0.33, 0.42, 0.55];
// How much the arms move (0 = still).
const MOTION = 1.2;

export type Renderer = {
  cols: number;
  rows: number;
  render: (time: number) => string;
};

function context(canvas: HTMLCanvasElement, options?: CanvasRenderingContext2DSettings) {
  const ctx = canvas.getContext("2d", options);
  if (!ctx) throw new Error("Canvas 2D is not available");
  return ctx;
}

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

  function paint(time: number) {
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
    for (const a of front) drawArm(armCtx, arms[a], body.isNear);
    sceneCtx.setTransform(1, 0, 0, 1, 0, 0);
    sceneCtx.drawImage(armLayer, 0, 0);
  }

  function render(time: number) {
    paint(time);
    const pixels = sceneCtx.getImageData(0, 0, scene.width, scene.height).data;

    // For each character: how full and how bright its 6 parts are -> best character.
    let html = "";
    for (let row = 0; row < rows; row++) {
      let open = -1;
      for (let col = 0; col < cols; col++) {
        let key = 0;
        let digit = 1;
        let filled = 0;
        let brightness = 0;
        for (let j = 0; j < PARTS_Y; j++) {
          for (let i = 0; i < PARTS_X; i++) {
            const part = (row * PARTS_Y + j) * scene.width + col * PARTS_X + i;
            const full = pixels[part * 4 + 3] / 255;
            const lit = pixels[part * 4] / 255 + (hash(part) - 0.5) * DITHER;
            const level = Math.min(1, Math.max(0, (lit - SHADOWS) / (HIGHLIGHTS - SHADOWS)));
            const value = level ** CONTRAST * full;
            key += Math.min(LEVELS - 1, Math.round(value * (LEVELS - 1))) * digit;
            digit *= LEVELS;
            filled += full;
            brightness += lit * full;
          }
        }
        let char = " ";
        let tone = open; // spaces keep the open color, so fewer tags are needed
        if (filled > 0.3) {
          char = glyphs[key];
          brightness /= filled;
          tone = TONE_STEPS.findIndex((step) => brightness < step);
          if (tone === -1) tone = TONE_STEPS.length;
        }
        if (tone !== open) {
          if (open >= 0) html += "</span>";
          html += `<span class="tone-${tone}">`;
          open = tone;
        }
        html += char;
      }
      if (open >= 0) html += "</span>";
      html += "\n";
    }
    return html;
  }

  return { cols, rows, render };
}
