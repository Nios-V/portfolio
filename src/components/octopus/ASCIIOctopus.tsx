import { useEffect, useRef } from "react";
import { buildGlyphTable, CELL_ASPECT } from "@/components/octopus/glyphs";
import { createRenderer, type Renderer } from "@/components/octopus/renderer";
import { useI18n } from "@/lib/i18n";

const FONT = '"JetBrains Mono", ui-monospace, monospace';
const FRAME_MS = 1000 / 30;

// Fewer characters on phones, so each one stays big enough to see.
const columnsFor = (viewportWidth: number) => (viewportWidth < 768 ? 90 : 180);

export function ASCIIOctopus() {
  const { t } = useI18n();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const art = artRef.current;
    if (!wrapper || !art) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: Renderer | null = null;
    let cancelled = false;

    // The biggest font size at which the whole drawing still fits on screen.
    const fit = () => {
      if (!renderer) return;
      const byHeight = (window.innerHeight * 0.95) / renderer.rows;
      const byWidth = (window.innerWidth * 0.98) / (renderer.cols * CELL_ASPECT);
      art.style.fontSize = `${Math.min(byHeight, byWidth)}px`;
    };
    window.addEventListener("resize", fit);

    // The characters are measured with the real font, so wait until it has loaded.
    document.fonts
      .load(`48px ${FONT}`)
      .then(() => {
        if (cancelled) return;
        renderer = createRenderer(buildGlyphTable(FONT), columnsFor(window.innerWidth));
        fit();
      })
      .catch((error: unknown) => console.error("Could not draw the octopus", error));

    let frame = 0;
    let last = 0;
    let drawn = false;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;

      // Fade out and drift up while the first screen scrolls away.
      const progress = window.scrollY / window.innerHeight;
      const opacity = Math.min(1, Math.max(0, 1 - progress * 1.3));
      wrapper.style.opacity = String(opacity);
      wrapper.style.transform = `translateY(${-progress * 40}vh) scale(${1 - progress * 0.15})`;

      // Nothing to draw yet, nobody can see it, or it should stay still and is already drawn.
      if (!renderer || opacity === 0 || (reduceMotion && drawn)) return;
      art.innerHTML = renderer.render(reduceMotion ? 0 : now / 1000);
      drawn = true;
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={wrapperRef}
        className="absolute inset-0 flex items-start justify-center pt-20 will-change-transform md:items-center md:pt-0"
      >
        <pre
          ref={artRef}
          role="img"
          aria-label={t.a11y.octopus}
          className="m-0 font-mono leading-none whitespace-pre text-primary"
        />
      </div>
    </div>
  );
}
