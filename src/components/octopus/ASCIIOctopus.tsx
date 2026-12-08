import { useEffect, useRef } from "react";
import { EYE, type Gaze } from "@/components/octopus/body";
import { buildGlyphTable, CELL_ASPECT } from "@/components/octopus/glyphs";
import { createRenderer, type Renderer } from "@/components/octopus/renderer";
import { ART_HEIGHT, ART_WIDTH } from "@/components/octopus/skeleton";
import { useI18n } from "@/lib/i18n";

const FONT = '"JetBrains Mono", ui-monospace, monospace';
const FRAME_MS = 1000 / 30;

// Fewer characters on phones, so each one stays big enough to see.
const columnsFor = (viewportWidth: number) => (viewportWidth < 768 ? 90 : 180);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// The eye straight ahead and open, for people who prefer less motion.
const STILL: Gaze = { x: 0, y: 0, open: 1 };
// A blink takes this long, half closing and half opening.
const BLINK_MS = 200;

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

    // Where the eye wants to look: at the pointer while it moves, otherwise somewhere at
    // random now and then. The eye moves part of the way there each frame, so it glides.
    const target = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };
    let lastPointer = -Infinity;
    let nextGlance = 0;
    const onPointerMove = (event: PointerEvent) => {
      const box = art.getBoundingClientRect();
      const eyeX = box.left + (box.width * EYE[0]) / ART_WIDTH;
      const eyeY = box.top + (box.height * EYE[1]) / ART_HEIGHT;
      target.x = clamp((event.clientX - eyeX) / (window.innerWidth / 3), -1, 1);
      target.y = clamp((event.clientY - eyeY) / (window.innerHeight / 3), -1, 1);
      lastPointer = event.timeStamp;
    };
    window.addEventListener("pointermove", onPointerMove);
    let nextBlink = 2000;
    let blinkStart = -Infinity;

    const gazeAt = (now: number): Gaze => {
      if (now - lastPointer > 3000 && now > nextGlance) {
        target.x = (Math.random() * 2 - 1) * 0.8;
        target.y = (Math.random() * 2 - 1) * 0.5;
        nextGlance = now + 1500 + Math.random() * 3000;
      }
      look.x += (target.x - look.x) * 0.3;
      look.y += (target.y - look.y) * 0.3;
      if (now > nextBlink) {
        blinkStart = now;
        nextBlink = now + 2500 + Math.random() * 4000;
      }
      // 1 (open) before and after a blink, 0 (closed) halfway through it.
      const open = Math.min(1, Math.abs((now - blinkStart) / (BLINK_MS / 2) - 1));
      return { x: look.x, y: look.y, open };
    };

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
      art.innerHTML = reduceMotion
        ? renderer.render(0, STILL)
        : renderer.render(now / 1000, gazeAt(now));
      drawn = true;
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", onPointerMove);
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
