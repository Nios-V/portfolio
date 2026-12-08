import { LEVELS, PARTS_X, PARTS_Y } from "@/components/octopus/glyphs";
import { hash } from "@/components/octopus/paint";

// Brightness that counts as black and as white, and a curve between them: below 1 pushes
// mid tones to dense characters, above 1 to lighter, more varied ones.
const SHADOWS = 0.02;
const HIGHLIGHTS = 0.6;
const CONTRAST = 1.2;
// A tiny fixed noise on the brightness, so smooth gradients don't turn into visible rings.
const DITHER = 0.07;
// Brightness where each color tone starts (tone-0 is the darkest, tone-5 the lightest).
const TONE_STEPS = [0.18, 0.25, 0.33, 0.42, 0.55];

// Turns a painted canvas into colored characters. The canvas has 2 x 3 pixels per character:
// how full and how bright those 6 parts are picks the character and its tone.
export function toAscii(pixels: Uint8ClampedArray, cols: number, rows: number, glyphs: string[]) {
  const width = cols * PARTS_X;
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
          const part = (row * PARTS_Y + j) * width + col * PARTS_X + i;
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
