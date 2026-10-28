"use client";

import { useEffect, useRef } from "react";

const TRAIL_COLORS = ["#58B8D8", "#1B5A8A", "#A9D1E8", "#3FA9CF"];

/**
 * Site-wide cursor: a SIMPLE default-style arrow, coloured brand
 * blue, plus the dissolving pixel trail when the mouse moves.
 * (The pen-with-nib cursor was replaced by this at Eman's call —
 * she preferred a plain arrow with just the trail effect.)
 * The arrow tip is the exact click point and never grows or drifts.
 * The dissolving pixel trail behind it is unchanged.
 * - Only on devices with a fine pointer (mouse). Touch devices keep native touch.
 * - Native cursor is hidden via CSS (globals.css) on fine pointers.
 * - Hidden over text inputs so the native I-beam takes over.
 * - Respects prefers-reduced-motion: no trail, just the arrow.
 *
 * Arrow geometry (24×24 viewBox, rendered at 32px): the tip is at
 * (4, 2) in viewBox units = (5px, 3px) at render size, so the main
 * div is offset by (-5px, -3px) and its transform origin is the tip.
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
        // Simple arrow: no growth over clickables, tip never drifts.
        main.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-5px, -3px)`;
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
      {/* simple blue arrow — tip at (5px, 3px) is the click point */}
      <div
        ref={mainRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[61] h-8 w-8 opacity-0"
        style={{ transformOrigin: "5px 3px" }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-full w-full"
          style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5)) drop-shadow(0 0 5px rgba(88,184,216,0.5))" }}
        >
          {/* default-style pointer arrow, filled brand sky blue */}
          <path
            d="M4 2 L4 20 L8 16 L11 22 L14 20 L11 14 L18 14 Z"
            fill="#58B8D8"
            stroke="#0E3355"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
