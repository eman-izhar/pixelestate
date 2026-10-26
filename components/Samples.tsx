"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/**
 * Samples (section 4) — ONE big before/after slider.
 * Not three small sliders, not a plain showcase slider: a single large
 * drag-handle comparison. Thumbnails switch the photo pair (4 photos),
 * so the one slider still covers the full showcase set.
 * Photos are Eman's own real listing photos (public/hero-*.jpg).
 * Honest preview: there are no real client "before" files yet, so the
 * BEFORE side is the same photo dulled (darker, flatter, desaturated)
 * to preview the difference — real client before/afters replace it
 * when available. See the note under the slider.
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
            subtitle="One big slider — drag to reveal the edit. Tap a thumbnail below to switch photos."
          />
        </Reveal>

        <Reveal delay={120}>
          {/* The ONE big before/after slider */}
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
          </div>

          {/* Caption + pair counter */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-base font-medium text-slate-200">
              <span className="text-brand-300">{slide.label}:</span> {slide.caption}
            </p>
            <p className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold tracking-widest text-white">
              {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </p>
          </div>

          {/* Thumbnails — switch the photo pair inside the one slider */}
          <div className="mt-4 grid grid-cols-4 gap-3 sm:gap-4">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show before and after for ${s.label}`}
                aria-current={i === index}
                onClick={() => goToPair(i)}
                className={`group overflow-hidden rounded-xl ring-2 transition-all duration-300 sm:rounded-2xl ${
                  i === index
                    ? "ring-brand-400 shadow-lg shadow-brand-400/20"
                    : "opacity-60 ring-white/10 hover:opacity-100 hover:ring-white/40"
                }`}
              >
                <img
                  src={s.src}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-slate-400">
            Preview: the before side is the same photo dulled to show the difference — real client before/afters replace it when available.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
