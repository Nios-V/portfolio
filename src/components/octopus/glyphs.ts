// A monospace character is about 0.6 times as wide as it is tall.
export const CELL_ASPECT = 0.6;

// Each character cell is split in 2 columns x 3 rows of parts. A character is picked by how
// much ink each of its 6 parts has, so the character's shape follows the shape of the drawing.
export const PARTS_X = 2;
export const PARTS_Y = 3;
// Each part's ink is rounded to one of these many levels (0, 0.25, 0.5, 0.75, 1).
export const LEVELS = 5;

// The characters the octopus can use: the same set as the original design, so it keeps its
// look (letters and soft punctuation) instead of picking busy symbols like $ or S.
const CHARSET = " .`',:-~;!=+ivxzcrnuoeasXJUCOQ0Zmwqdbkh#%8MW@";

const SIZE = 48;
const PARTS = PARTS_X * PARTS_Y;
const ESCAPED: Record<string, string> = { "<": "&lt;", ">": "&gt;", "&": "&amp;" };

type Glyph = { char: string; parts: Float32Array };

// Draws every character of the set on a small canvas and measures how much of each part
// is covered.
function measureGlyphs(font: string): Glyph[] {
  const width = Math.round(SIZE * CELL_ASPECT);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas 2D is not available");
  ctx.font = `${SIZE}px ${font}`;
  ctx.textBaseline = "top";
  ctx.fillStyle = "#fff";

  const partArea = (width * SIZE) / PARTS;
  const glyphs: Glyph[] = [];
  for (const char of CHARSET) {
    ctx.clearRect(0, 0, width, SIZE);
    ctx.fillText(char, 0, SIZE * 0.08);
    const pixels = ctx.getImageData(0, 0, width, SIZE).data;
    const parts = new Float32Array(PARTS);
    for (let y = 0; y < SIZE; y++) {
      const row = Math.min(PARTS_Y - 1, Math.floor((y / SIZE) * PARTS_Y));
      for (let x = 0; x < width; x++) {
        const col = Math.min(PARTS_X - 1, Math.floor((x / width) * PARTS_X));
        parts[row * PARTS_X + col] += pixels[(y * width + x) * 4 + 3] / 255 / partArea;
      }
    }
    glyphs.push({ char: ESCAPED[char] ?? char, parts });
  }

  // The most covered part of any character counts as full (1).
  let max = 0;
  for (const glyph of glyphs) for (const value of glyph.parts) max = Math.max(max, value);
  for (const glyph of glyphs) for (let i = 0; i < PARTS; i++) glyph.parts[i] /= max;
  return glyphs;
}

// Lookup table: for every combination of levels in the 6 parts, the character that matches
// it best. A combination is stored as a number with one base-LEVELS digit per part.
export function buildGlyphTable(font: string): string[] {
  const glyphs = measureGlyphs(font);
  const table: string[] = [];
  const target = new Float32Array(PARTS);
  for (let key = 0; key < LEVELS ** PARTS; key++) {
    let rest = key;
    for (let i = 0; i < PARTS; i++) {
      target[i] = (rest % LEVELS) / (LEVELS - 1);
      rest = Math.floor(rest / LEVELS);
    }
    let best = " ";
    let bestError = Infinity;
    for (const glyph of glyphs) {
      let error = 0;
      for (let i = 0; i < PARTS; i++) error += (glyph.parts[i] - target[i]) ** 2;
      if (error < bestError) {
        bestError = error;
        best = glyph.char;
      }
    }
    table.push(best);
  }
  return table;
}
