import { useEffect, useRef } from "react";
import { buildGlyphTable, CELL_ASPECT } from "@/components/octopus/glyphs";
import { createSideRenderer, type SideRenderer } from "@/components/octopus/sides";

const FONT = '"JetBrains Mono", ui-monospace, monospace';
const FRAME_MS = 1000 / 30;

const columnsFor = (viewportWidth: number) => (viewportWidth < 768 ? 90 : 180);
const clamp = (value: number) => Math.min(1, Math.max(0, value));

// Tentacles that climb the left and right edges once the hero octopus has swum away.
// They are decoration only, so screen readers skip them.
export function SideTentacles() {
  const artRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let glyphs: string[] | null = null;
    let renderer: SideRenderer | null = null;
    let cancelled = false;
    let lastReveal = -1;

    // The drawing depends on the screen's shape, so it is made again when the window changes.
    const setup = () => {
      if (!glyphs) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer = createSideRenderer(glyphs, columnsFor(width), width, height);
      art.style.fontSize = `${width / (renderer.cols * CELL_ASPECT)}px`;
      lastReveal = -1;
    };
    window.addEventListener("resize", setup);

    document.fonts
      .load(`48px ${FONT}`)
      .then(() => {
        if (cancelled) return;
        glyphs = buildGlyphTable(FONT);
        setup();
      })
      .catch((error: unknown) => console.error("Could not draw the side tentacles", error));

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;

      const scroll = window.scrollY;
      const page = document.documentElement.scrollHeight;
      // 0 on the first screen, 1 once a bit more than half of it has scrolled away.
      const reveal = clamp((scroll / window.innerHeight - 0.3) / 0.5);
      // 1 on the last screen of the page, where nothing else is in the way.
      const atEnd = clamp(1 - (page - (scroll + window.innerHeight)) / window.innerHeight);
      art.style.opacity = String(Math.min(1, reveal * 2) * (0.45 + 0.4 * atEnd));

      if (!renderer || reveal === 0) return;
      // With reduced motion they still slide in, but only draw again when the scroll moved them.
      if (reduceMotion && reveal === lastReveal) return;
      lastReveal = reveal;
      art.innerHTML = renderer.render(
        reduceMotion ? 0 : now / 1000,
        reduceMotion ? 0 : scroll,
        reveal,
      );
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", setup);
    };
  }, []);

  return (
    <pre
      ref={artRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 m-0 overflow-hidden font-mono leading-none whitespace-pre text-primary opacity-0"
    />
  );
}
