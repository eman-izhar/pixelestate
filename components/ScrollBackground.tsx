"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-driven page background for the homepage — spacer-based.
 *
 * Every homepage section now carries its OWN solid background (white
 * sections bg-white, dark sections bg-brand-950), so text is always on
 * solid colour. The colour change between sections happens only inside
 * the empty MorphStretch bands between them: this fixed layer behind
 * everything shows through the transparent stretches and morphs from
 * one section's colour to the next as you scroll through a stretch.
 * A stretch is 60vh tall and the morph runs across the whole stretch
 * plus one viewport of scrolling (entering at the bottom to exiting at
 * the top), eased — slow, with no text ever on a mid-morph colour.
 *
 * Earlier designs tried to morph across section boundaries themselves
 * (zones centred on or ending at section tops). They all failed the
 * same way: with sections sitting right next to each other there is no
 * empty scroll distance, so every morph ran while some text was
 * entering or leaving the screen and the text sat on grey. Moving the
 * morph into dedicated empty stretches is what finally separates the
 * colour change from the text.
 *
 * Reduced motion: no morph — the background jumps to the next section's
 * colour at each stretch's top. Sections keep their solid backgrounds
 * either way, so text is always readable.
 */

type RGB = [number, number, number];
const DARK: RGB = [4, 13, 28]; // brand-950
const WHITE: RGB = [255, 255, 255];

const parse = (s: string | null, fallback: RGB): RGB => {
  if (!s) return fallback;
  const parts = s.split(",").map((n) => parseInt(n.trim(), 10));
  return parts.length === 3 && parts.every((n) => !Number.isNaN(n))
    ? [parts[0], parts[1], parts[2]]
    : fallback;
};
const lerp = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];
const css = (c: RGB) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
const smooth = (t: number) => t * t * (3 - 2 * t);

type Stretch = { top: number; height: number; from: RGB; to: RGB };

export default function ScrollBackground() {
  const [color, setColor] = useState(css(DARK));
  const colorRef = useRef(css(DARK));
  const stretchesRef = useRef<Stretch[]>([]);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const y = window.scrollY;
      stretchesRef.current = Array.from(
        document.querySelectorAll<HTMLElement>("[data-morph-from]")
      ).map((el) => ({
        top: el.getBoundingClientRect().top + y,
        height: el.getBoundingClientRect().height,
        from: parse(el.dataset.morphFrom ?? null, DARK),
        to: parse(el.dataset.morphTo ?? null, DARK),
      }));
    };

    const compute = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const stretches = stretchesRef.current;
      let next = stretches.length > 0 ? stretches[0].from : DARK;
      for (const s of stretches) {
        // The stretch is on screen while scrolling from (top - vh)
        // (it first appears at the viewport bottom) to
        // (top + height) (it has left at the viewport top).
        const start = s.top - vh;
        const end = s.top + s.height;
        if (reducedRef.current) {
          if (y >= s.top) next = s.to;
          else break;
          continue;
        }
        if (y >= start && y <= end) {
          const t = (y - start) / (end - start);
          next = lerp(s.from, s.to, smooth(Math.min(1, Math.max(0, t))));
          break;
        }
        if (y > end) {
          next = s.to;
          continue;
        }
        break; // before this stretch: colour is the previous stretch's `to`
      }
      const str = css(next);
      if (str !== colorRef.current) {
        colorRef.current = str;
        setColor(str);
      }
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    const onResize = () => {
      measure();
      compute();
    };
    measure();
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: -1, backgroundColor: color }}
    />
  );
}
