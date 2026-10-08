"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RoomIllustration } from "./Hero";

type Props = {
  caption?: string;
  id?: string;
};

/**
 * Working before/after slider. Drag the handle (mouse or touch) to reveal
 * the edited version over the unedited one. On first scroll into view it
 * performs one smooth sweep so visitors notice the interaction.
 * Pure CSS/SVG imagery — works offline.
 */
export default function BeforeAfter({ caption, id }: Props) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const sweptRef = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, pct)));
  }, []);

  // One smooth intro sweep when the slider first scrolls into view.
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !sweptRef.current) {
          sweptRef.current = true;
          obs.disconnect();
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const start = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setPos(18 + eased * 44); // 18% → 62% → settles back
            if (t < 1) requestAnimationFrame(tick);
            else {
              const back = performance.now();
              const backDur = 900;
              const backTick = (n: number) => {
                const bt = Math.min(1, (n - back) / backDur);
                const be = 1 - Math.pow(1 - bt, 3);
                setPos(62 - be * 12); // settle to 50%
                if (bt < 1) requestAnimationFrame(backTick);
              };
              requestAnimationFrame(backTick);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    update(e.clientX);
    const move = (ev: PointerEvent) => update(ev.clientX);
    const up = () => {
      setDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-lg shadow-black/30">
      <div
        ref={trackRef}
        id={id}
        className="ba-handle relative aspect-[3/2] w-full select-none overflow-hidden"
        onPointerDown={onPointerDown}
        role="slider"
        aria-label="Before and after comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
          if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
        }}
      >
        {/* After (edited) base layer */}
        <div className="absolute inset-0">
          <RoomIllustration variant="edited" />
        </div>
        {/* Before layer, clipped to the left of the handle */}
        <div
          className="ba-clip absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <RoomIllustration variant="before" />
        </div>
        {/* Handle line */}
        <div
          className="absolute inset-y-0 transition-[left] duration-75"
          style={{ left: `calc(${pos}% - 2px)` }}
          aria-hidden="true"
        >
          <div className="h-full w-1 bg-white shadow-[0_0_12px_rgba(8,24,48,0.45)]" />
        </div>
        {/* Handle knob */}
        <div
          className={`absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-xl ring-4 transition-[left] duration-75 ${
            dragging ? "ring-brand-300" : "ring-brand-100"
          }`}
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l-4 6 4 6M15 6l4 6-4 6" />
          </svg>
        </div>
        <span className="absolute left-3 top-3 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-bold text-white">
          BEFORE
        </span>
        <span className="absolute right-3 top-3 rounded-md bg-brand-600 px-2.5 py-1 text-xs font-bold text-white">
          AFTER
        </span>
      </div>
      {caption && (
        <figcaption className="border-t border-white/10 px-5 py-3 text-sm text-slate-300">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
