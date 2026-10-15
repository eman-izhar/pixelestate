"use client";

import { useEffect, useRef } from "react";

const TRAIL_COLORS = ["#58B8D8", "#1B5A8A", "#A9D1E8", "#3FA9CF"];

/**
 * Site-wide pixel-trail cursor (Pixel Estate brand: pixels dissolving).
 * A small pixel square follows the mouse and leaves a trail of tiny
 * dissolving pixels behind it.
 * - Only on devices with a fine pointer (mouse). Touch devices keep native touch.
 * - Native cursor is hidden via CSS (globals.css) on fine pointers.
 * - Hidden over text inputs so the native I-beam takes over.
 * - Grows slightly over clickable elements.
 * - Respects prefers-reduced-motion: no trail, just the square.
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
        const scale = interactiveRef.current ? 1.6 : 1;
        main.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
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
      {/* trail layer — dissolving pixels */}
      <div
        ref={trailRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      />
      {/* main pixel cursor */}
      <div
        ref={mainRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[61] h-3 w-3 bg-brand-400 opacity-0 shadow-[0_0_10px_rgba(88,184,216,0.8)]"
      />
    </>
  );
}
