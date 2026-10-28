"use client";

import { useEffect, useRef } from "react";

const TRAIL_COLORS = ["#58B8D8", "#1B5A8A", "#A9D1E8", "#3FA9CF"];

/**
 * Site-wide pen cursor (Pixel Estate brand: editing by hand).
 * A diagonal pen follows the mouse with its NIB TIP as the exact
 * click point — the tip stays pinned to the mouse position even
 * when the pen grows slightly over clickable elements (the scale
 * uses the nib tip as its transform origin, so the tip never drifts).
 * The dissolving pixel trail behind it is unchanged.
 * - Only on devices with a fine pointer (mouse). Touch devices keep native touch.
 * - Native cursor is hidden via CSS (globals.css) on fine pointers.
 * - Hidden over text inputs so the native I-beam takes over.
 * - Respects prefers-reduced-motion: no trail, just the pen.
 *
 * Pen geometry (48×48 viewBox, rendered at 40px): the nib tip is at
 * (2, 46) in viewBox units = (2px, 38px) at render size, so the main
 * div is offset by (-2px, -38px) and its transform origin is the tip.
 */
export default function PixelCursor() {
  const mainRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };
    const interactiveRef = { current: false };
    const visibleRef = { current: false };
    let lastSpawn = 0;
    let colorIdx = 0;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.4;
      pos.y += (target.y - pos.y) * 0.4;
      const main = mainRef.current;
      if (main) {
        // Gentle growth over clickables (1.25×, not 1.6× — a pen at
        // 1.6× would be ~64px and hide the text under it).
        const scale = interactiveRef.current ? 1.25 : 1;
        main.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-2px, -38px) scale(${scale})`;
        main.style.opacity = visibleRef.current ? "1" : "0";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement | null;
      visibleRef.current = !el?.closest("input, textarea, select, [contenteditable]");
      interactiveRef.current = !!el?.closest("a, button, [role='button']");
      if (reduced) return;
      const now = performance.now();
      if (now - lastSpawn > 45) {
        lastSpawn = now;
        const container = trailRef.current;
        if (container) {
          const bit = document.createElement("div");
          const size = 4 + Math.random() * 5;
          bit.className = "pixel-trail-bit";
          bit.style.left = `${e.clientX}px`;
          bit.style.top = `${e.clientY}px`;
          bit.style.width = `${size}px`;
          bit.style.height = `${size}px`;
          bit.style.background = TRAIL_COLORS[colorIdx % TRAIL_COLORS.length];
          colorIdx += 1;
          container.appendChild(bit);
          bit.addEventListener("animationend", () => bit.remove());
          while (container.childNodes.length > 40) container.firstChild?.remove();
        }
      }
    };
    const onLeave = () => {
      visibleRef.current = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      {/* trail layer — dissolving pixels (unchanged) */}
      <div
        ref={trailRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      />
      {/* pen cursor — nib tip at (2px, 38px) is the click point */}
      <div
        ref={mainRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[61] h-10 w-10 opacity-0"
        style={{ transformOrigin: "2px 38px" }}
      >
        <svg
          viewBox="0 0 48 48"
          className="h-full w-full"
          style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.45)) drop-shadow(0 0 6px rgba(88,184,216,0.55))" }}
        >
          {/* pen barrel (diagonal, top-right) */}
          <polygon points="30,4 44,18 24,38 10,24" fill="#1B5A8A" />
          {/* barrel highlight stripe */}
          <polygon points="30,4 36,10 16,30 10,24" fill="#58B8D8" opacity="0.55" />
          {/* barrel end cap edge */}
          <line x1="30" y1="4" x2="44" y2="18" stroke="#58B8D8" strokeWidth="2" strokeLinecap="round" />
          {/* nib (bottom-left, sky) — tip at (2,46) */}
          <polygon points="10,24 24,38 2,46" fill="#58B8D8" />
          {/* nib slit from tip toward the barrel */}
          <line x1="2" y1="46" x2="14" y2="34" stroke="#081830" strokeWidth="1.5" strokeLinecap="round" />
          {/* nib breather hole */}
          <circle cx="12" cy="36" r="1.8" fill="#081830" />
        </svg>
      </div>
    </>
  );
}
