"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/**
 * Samples (section 4) — ONE big showcase slider.
 * Replaces the three small cartoon before/after sliders.
 * Uses Eman's own real listing photos (public/hero-*.jpg) — the same
 * finals already on the hero, shown here full-frame, one at a time.
 * To add a 5th showcase image: add one entry below + its photo file.
 */
const SLIDES = [
  {
    src: "/hero-1.jpg",
    alt: "Suburban home exterior in daylight",
    label: "Exterior · Daylight",
    caption: "Clean daylight exterior, balanced and listing-ready.",
  },
  {
    src: "/hero-2.jpg",
    alt: "Luxury villa with pool at twilight",
    label: "Twilight · Pool villa",
    caption: "Twilight warmth that makes the listing glow after dark.",
  },
  {
    src: "/hero-3.jpg",
    alt: "Warmly lit home entrance at twilight",
    label: "Entrance · Twilight",
    caption: "Warm light at the door — the first photo buyers remember.",
  },
  {
    src: "/hero-4.jpg",
    alt: "Bright dining area interior",
    label: "Interior · Dining",
    caption: "Bright, balanced interiors that feel open and lived-in.",
  },
];

const SLIDE_MS = 5000;

export default function Samples() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const goTo = useCallback((i: number) => {
    setIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-advance (disabled only for reduced motion — never pauses on hover,
  // same as the hero slider).
  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [reducedMotion, index]);

  const slide = SLIDES[index];

  return (
    <section id="samples" className="scroll-mt-20 bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Showcase"
            title="See the finish up close."
            subtitle="One big slider — our edited listing photos, full-frame. Swipe, tap the arrows, or pick a thumbnail."
          />
        </Reveal>

        <Reveal delay={120}>
          <div
            className="relative mt-14 overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 ring-1 ring-white/10"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(diff) > 50) goTo(index + (diff < 0 ? 1 : -1));
              touchX.current = null;
            }}
          >
            {/* Big single slider — crossfade + slow Ken Burns, like the hero */}
            <div className="relative h-[420px] sm:h-[540px] lg:h-[680px]">
              {SLIDES.map((s, i) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
                    i === index ? "z-10 opacity-100" : "z-0 opacity-0"
                  } ${i === index && !reducedMotion ? "kenburns" : ""}`}
                />
              ))}

              {/* Readability gradient + caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-brand-950/90 via-brand-950/40 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 z-30 px-5 pb-8 pt-4 sm:px-8">
                <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-200 backdrop-blur-sm">
                  {slide.label}
                </p>
                <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-white sm:text-lg">
                  {slide.caption}
                </p>
              </div>

              {/* Counter */}
              <p className="absolute right-4 top-4 z-30 rounded-full bg-brand-950/60 px-3 py-1 text-sm font-bold tracking-widest text-white backdrop-blur-sm sm:right-6 sm:top-6">
                {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
              </p>

              {/* Prev / next — visible on mobile too (phone-first) */}
              <button
                type="button"
                aria-label="Previous showcase photo"
                onClick={() => goTo(index - 1)}
                className="absolute left-4 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-brand-950/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-brand-600 sm:left-6"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next showcase photo"
                onClick={() => goTo(index + 1)}
                className="absolute right-4 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-brand-950/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-brand-600 sm:right-6"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Auto-advance progress bar */}
              {!reducedMotion && (
                <div className="absolute inset-x-0 bottom-0 z-40 h-1 bg-white/10">
                  <div
                    key={index}
                    className="h-full bg-brand-400"
                    style={{ animation: `slide-progress ${SLIDE_MS}ms linear forwards` }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Thumbnails — one per showcase image, tap to jump */}
          <div className="mt-5 grid grid-cols-4 gap-3 sm:gap-4">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show ${s.label}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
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
            Showing our edited listing photos — send a 5th showcase image any time and it slots straight in.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
