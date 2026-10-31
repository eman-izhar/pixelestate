"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-driven page background for the homepage.
 * One fixed layer behind everything whose colour slowly morphs as you
 * scroll — dark navy in the dark sections, white in the light sections —
 * instead of a fixed gradient stripe you scroll past. Each change takes
 * about one viewport height of scrolling and finishes just before the
 * next section arrives, eased, so slow scrolling means a slow colour
 * change — and content settles on its solid theme colour.
 *
 * Sections themselves carry NO background on the homepage (their own
 * gradients/solid colours were removed); this layer is the only page
 * background, so the morph is continuous from top to bottom. Text and
 * card colours still flip per section (dark sections: white text,
 * light sections: dark navy text), so content is readable once it
 * settles in its section — during the morph itself the background
 * passes through mid blue-greys, which is the intended slow change.
 *
 * Reduced motion: no morph — the background jumps straight to the
 * current section's theme colour at each boundary, so text is always
 * on its matching solid colour.
 */

type RGB = [number, number, number];
const DARK: RGB = [4, 13, 28]; // brand-950
const WHITE: RGB = [255, 255, 255];

// Sections in scroll order after the hero (hero zone itself is dark).
const STOPS: { id: string; color: RGB }[] = [
  { id: "services", color: WHITE },
  { id: "why-us", color: DARK },
  { id: "samples", color: WHITE },
  { id: "process", color: DARK },
  { id: "stats", color: WHITE },
  { id: "testimonials", color: DARK },
  { id: "faq", color: WHITE },
  { id: "contact", color: DARK },
];

const lerp = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];
const css = (c: RGB) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function ScrollBackground() {
  const [color, setColor] = useState(css(DARK));
  const colorRef = useRef(css(DARK));
  const topsRef = useRef<{ top: number; color: RGB }[]>([]);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const y = window.scrollY;
      topsRef.current = STOPS.map((s) => {
        const el = document.getElementById(s.id);
        return el ? { top: el.getBoundingClientRect().top + y, color: s.color } : null;
      }).filter((t): t is { top: number; color: RGB } => t !== null);
    };

    const compute = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const stops = topsRef.current;
      let next = DARK;
      if (stops.length > 0) {
        if (reducedRef.current) {
          // Solid theme of the section whose top has passed.
          let current = DARK;
          for (const s of stops) {
            if (y >= s.top) current = s.color;
            else break;
          }
          next = current;
        } else {
          // Morph zones END just before each section's top (not after it):
          // the previous design centred zones on section tops, so a short
          // section's content was centred on screen while its morph was
          // still early — white testimonial text washed out on a still-
          // light background. Ending each morph before the section arrives
          // means content is on (or within a few percent of) its solid
          // theme colour by the time it settles on screen. Zones are
          // clamped to start no earlier than the previous zone's end, so
          // short sections compress their morph instead of jumping.
          let prevEnd = -Infinity;
          let prevColor: RGB = DARK;
          let found = false;
          for (const s of stops) {
            const end = s.top - 0.2 * vh;
            const start = Math.max(s.top - 1.2 * vh, prevEnd);
            if (y >= start && y <= end && end > start) {
              const t = (y - start) / (end - start);
              next = lerp(prevColor, s.color, smooth(Math.min(1, Math.max(0, t))));
              found = true;
              break;
            }
            if (y > end) prevColor = s.color;
            prevEnd = end;
            if (y < start) break;
          }
          if (!found) next = prevColor;
        }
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
    measure();
    compute();
    const onResize = () => {
      measure();
      compute();
    };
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
