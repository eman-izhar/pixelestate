"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/**
 * Samples (section 4) — ONE big before/after slider.
 * No thumbnails below: photo pairs switch with the side arrows, and the
 * pair number sits on the slider itself. Nothing sits underneath it.
 * Photos are Eman's own real listing photos (public/hero-*.jpg).
 * Honest preview: there are no real client "before" files yet, so the
 * BEFORE side is the same photo dulled (darker, flatter, desaturated)
 * to preview the difference — real client before/afters replace it
 * when available. See the small note inside the slider.
 */
const SLIDES = [
  {
    src: "/hero-1.jpg",
    alt: "Suburban home exterior in daylight",
    label: "Exterior · Daylight",
    caption: "Flat daylight exterior → balanced, listing-ready.",
  },
  {
    src: "/hero-2.jpg",
    alt: "Luxury villa with pool at twilight",
    label: "Twilight · Pool villa",
    caption: "Daylight pool villa → warm twilight glow.",
  },
  {
    src: "/hero-3.jpg",
    alt: "Warmly lit home entrance at twilight",
    label: "Entrance · Twilight",
    caption: "Dull entrance shot → warm light buyers remember.",
  },
  {
    src: "/hero-4.jpg",
    alt: "Bright dining area interior",
    label: "Interior · Dining",
    caption: "Flat interior light → bright, balanced room.",
  },
];

/** Dull "before" look: same photo, darker + flatter + less colour. No blur. */
const BEFORE_FILTER =
  "grayscale(0.35) brightness(0.72) contrast(0.85) saturate(0.55)";

export default function Samples() {
  const [index, setIndex] = useState(0);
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

  // One smooth intro sweep when the slider first scrolls into view, so
  // visitors notice the handle. Skipped for reduced motion.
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
            setPos(18 + eased * 44);
            if (t < 1) requestAnimationFrame(tick);
            else {
              const back = performance.now();
              const backDur = 900;
              const backTick = (n: number) => {
                const bt = Math.min(1, (n - back) / backDur);
                const be = 1 - Math.pow(1 - bt, 3);
                setPos(62 - be * 12);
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

  const goToPair = (i: number) => {
    setIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
    setPos(50);
  };

  const slide = SLIDES[index];

  return (
    <section id="samples" className="scroll-mt-20 bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Before & after"
            title="Drag the handle. See the difference."
            subtitle="One big slider — drag to reveal the edit. Use the side arrows to switch photos."
          />
        </Reveal>

        <Reveal delay={120}>
          {/* The ONE big before/after slider — nothing below it */}
          <div
            ref={trackRef}
            role="slider"
            aria-label={`Before and after comparison — ${slide.label}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
              if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
            }}
            onPointerDown={onPointerDown}
            className="ba-handle relative mt-14 h-[420px] select-none overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 ring-1 ring-white/10 sm:h-[540px] lg:h-[680px]"
          >
            {/* AFTER (edited) base layer — the real photo */}
            <img
              src={slide.src}
              alt={slide.alt}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* BEFORE layer, clipped to the left of the handle */}
            <div
              className="ba-clip absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={slide.src}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="h-full w-full object-cover"
                style={{ filter: BEFORE_FILTER }}
              />
            </div>

            {/* Handle line */}
            <div
              className="absolute inset-y-0"
              style={{ left: `calc(${pos}% - 2px)` }}
              aria-hidden="true"
            >
              <div className="h-full w-1 bg-white shadow-[0_0_12px_rgba(8,24,48,0.45)]" />
            </div>
            {/* Handle knob */}
            <div
              className={`absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-xl ring-4 sm:h-14 sm:w-14 ${
                dragging ? "ring-brand-300" : "ring-brand-100"
              }`}
              style={{ left: `${pos}%` }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l-4 6 4 6M15 6l4 6-4 6" />
              </svg>
            </div>

            <span className="absolute left-4 top-4 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-bold text-white">
              BEFORE
            </span>
            <span className="absolute right-4 top-4 rounded-md bg-brand-600 px-2.5 py-1 text-xs font-bold text-white">
              AFTER
            </span>

            {/* Side arrows — switch to the previous / next photo pair.
                stopPropagation so tapping an arrow doesn't drag the handle. */}
            <button
              type="button"
              aria-label="Previous photo"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => goToPair(index - 1)}
              className="absolute left-4 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-brand-950/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-brand-600 sm:left-6"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => goToPair(index + 1)}
              className="absolute right-4 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-brand-950/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-brand-600 sm:right-6"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Caption, pair number + preview note — on the slider, not below it */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-brand-950/90 via-brand-950/40 to-transparent"
            />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex flex-wrap items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-6">
              <div className="max-w-xl">
                <p className="text-base font-medium text-white sm:text-lg">
                  <span className="text-brand-300">{slide.label}:</span> {slide.caption}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Preview: the before side is the same photo dulled — real client before/afters replace it when available.
                </p>
              </div>
              <p className="rounded-full bg-brand-950/60 px-3 py-1 text-sm font-bold tracking-widest text-white backdrop-blur-sm">
                {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
