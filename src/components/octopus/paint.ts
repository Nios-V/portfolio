// The octopus is painted in grays on hidden canvases: a pixel's brightness is how lit it is and
// its alpha is how much octopus is there. The ASCII step later turns both into characters.
export const gray = (light: number) => {
  const n = Math.round(Math.min(1, Math.max(0, light)) * 255);
  return `rgb(${n},${n},${n})`;
};

// A pseudo-random number in [0, 1) that is always the same for the same n, so spots and
// speckles stay in place from one frame to the next.
export const hash = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// 0 below `from`, 1 above `to`, and a smooth S-shaped curve in between.
export const smoothstep = (from: number, to: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return u * u * (3 - 2 * u);
};

export function fillCircle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  fill: string,
) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

// The 2D drawing context of a canvas; every browser this site supports has one.
export function context(canvas: HTMLCanvasElement, options?: CanvasRenderingContext2DSettings) {
  const ctx = canvas.getContext("2d", options);
  if (!ctx) throw new Error("Canvas 2D is not available");
  return ctx;
}
