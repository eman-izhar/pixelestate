"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A light section whose background melts with the scroll itself.
 *
 * As the section enters the viewport its background colour eases from
 * the neighbouring dark sections' navy to white over most of a screen
 * of scrolling, holds white while the section is centred, then eases
 * back to navy as it leaves. No separate band, no edge: the colour of
 * the screen itself changes while you scroll, slowly enough that the
 * theme change is barely noticeable.
 *
 * Text colour is driven by the same progress through CSS variables
 * (--ink, --ink-soft, --ink-accent, --line, --chip), flipping from
 * light to dark across the middle of the melt, so text stays readable
 * at every point and can reveal promptly instead of waiting for the
 * background to settle.
 *
 * Reduced motion: no melt — the section is simply white with dark text.
 */

type RGB = [number, number, number];
const NAVY: RGB = [4, 13, 28]; // brand-950
const WHITE: RGB = [255, 255, 255];
const INK_LIGHT: RGB = [255, 255, 255];
const INK_DARK: RGB = [4, 13, 28];
const SOFT_LIGHT: RGB = [203, 213, 225]; // slate-300
const SOFT_DARK: RGB = [71, 85, 105]; // slate-600
const ACCENT_LIGHT: RGB = [88, 184, 216]; // brand-400
const ACCENT_DARK: RGB = [27, 90, 138]; // brand-600

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];
const css = (c: RGB) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;

export default function BlendSection({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      if (reduced) {
        el.style.background = `linear-gradient(to bottom, ${css(NAVY)} 0, ${css(WHITE)} 20vh, ${css(WHITE)} calc(100% - 20vh), ${css(NAVY)} 100%)`;
        el.style.setProperty("--ink", css(INK_DARK));
        el.style.setProperty("--ink-soft", css(SOFT_DARK));
        el.style.setProperty("--ink-accent", css(ACCENT_DARK));
        el.style.setProperty("--line", "rgba(4, 13, 28, 0.15)");
        el.style.setProperty("--chip", "#FFFFFF");
        return;
      }
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      // Melt in while the section top travels from the viewport bottom
      // to the upper quarter; melt out while its bottom travels from
      // the lower quarter to the viewport top. White in between.
      const pIn = clamp01((vh - rect.top) / (vh * 0.75));
      const pOut = clamp01(rect.bottom / (vh * 0.75));
      const p = smooth(Math.min(pIn, pOut));
      // Text flips across the middle of the melt, so contrast holds.
      const inkP = smooth(clamp01((p - 0.4) / 0.2));
      // Spatial blend at both edges (always navy, matching the dark
      // neighbours) around a centre colour that melts with scroll —
      // so the join itself is blended, never a sharp line, and the
      // mid-melt state is a gradient, never a flat slab.
      const centre = css(lerp(NAVY, WHITE, p));
      el.style.background = `linear-gradient(to bottom, ${css(NAVY)} 0, ${centre} 20vh, ${centre} calc(100% - 20vh), ${css(NAVY)} 100%)`;
      el.style.setProperty("--ink", css(lerp(INK_LIGHT, INK_DARK, inkP)));
      el.style.setProperty("--ink-soft", css(lerp(SOFT_LIGHT, SOFT_DARK, inkP)));
      el.style.setProperty("--ink-accent", css(lerp(ACCENT_LIGHT, ACCENT_DARK, inkP)));
      el.style.setProperty(
        "--line",
        inkP < 0.5 ? "rgba(255, 255, 255, 0.2)" : "rgba(4, 13, 28, 0.15)"
      );
      el.style.setProperty(
        "--chip",
        inkP < 0.5 ? "rgba(255, 255, 255, 0.07)" : "#FFFFFF"
      );
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={className}
      style={
        {
          background: css(NAVY),
          "--ink": css(INK_LIGHT),
          "--ink-soft": css(SOFT_LIGHT),
          "--ink-accent": css(ACCENT_LIGHT),
          "--line": "rgba(255, 255, 255, 0.2)",
          "--chip": "rgba(255, 255, 255, 0.07)",
        } as React.CSSProperties
      }
    >
      {children}
    </section>
  );
}
