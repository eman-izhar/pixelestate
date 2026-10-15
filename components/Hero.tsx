"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hero — rounded-rectangle image slider (almost full width, not full screen).
 * Auto-advancing slides with crossfade + slow Ken Burns zoom, arrows, dots
 * with an animated progress bar, and the headline layered on top.
 * Pauses on hover; respects prefers-reduced-motion.
 */
const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    alt: "Luxury home exterior at dusk, professionally edited",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    alt: "Bright staged living room interior",
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
    alt: "Modern villa with pool at twilight",
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
    alt: "Staged interior with designer furniture",
  },
];

const SLIDE_MS = 5000;

/** Animated count-up for the hero stats (0 → value, eased). */
function CountUp({ value, suffix, reducedMotion }: { value: number; suffix: string; reducedMotion: boolean }) {
  const [display, setDisplay] = useState(reducedMotion ? value : 0);
  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reducedMotion]);
  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [headlineClicks, setHeadlineClicks] = useState(0);
  const [cta, setCta] = useState<"started" | "samples" | null>(null);
  const [statPulse, setStatPulse] = useState<number | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const goTo = useCallback((i: number) => {
    setIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-advance (disabled when paused, hovered, or reduced motion).
  useEffect(() => {
    if (paused || reducedMotion) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, reducedMotion, index]);

  return (
    <section className="relative bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 pb-16 pt-28 sm:pb-20 sm:pt-32">
      {/* Rounded-rectangle slider panel — 100px margin from the sides on desktop */}
      <div
        className="hero-in relative mx-4 sm:mx-8 lg:mx-[100px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative min-h-[85vh] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:h-[1080px] lg:min-h-[1080px]">
          {/* Slides — crossfade + Ken Burns zoom on the active slide */}
          {SLIDES.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              aria-hidden={i !== index}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
                i === index ? "z-10 opacity-100" : "z-0 opacity-0"
              } ${i === index && !reducedMotion ? "kenburns" : ""}`}
            />
          ))}

          {/* Dark overlay so the text stays readable over every photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-brand-950/80 via-brand-950/45 to-brand-950/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-brand-950/60 via-transparent to-brand-950/50"
          />

          {/* Text layered on top of the slider */}
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center sm:px-6">
            <p className="hero-in inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
              The professional real estate photo and video editing company
            </p>
            {/* Clickable headline — tap it and the text flashes through color */}
            <div
              role="button"
              tabIndex={0}
              title="Tap the headline for a little sparkle"
              aria-label="Headline — tap to animate"
              onClick={() => setHeadlineClicks((c) => c + 1)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setHeadlineClicks((c) => c + 1);
                }
              }}
              onMouseMove={(e) => {
                const badge = cursorRef.current;
                if (badge) {
                  badge.style.left = `${e.clientX}px`;
                  badge.style.top = `${e.clientY}px`;
                }
              }}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="headline-group cursor-none"
            >
              <h1
                className="hero-in mt-6 max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white transition-colors duration-500 [word-spacing:0.08em] sm:text-6xl lg:text-7xl"
                style={{ animationDelay: "0.12s" }}
              >
                Listing-ready media that makes buyers{" "}
                <span
                  key={headlineClicks}
                  className={`headline-shimmer bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent ${
                    headlineClicks > 0 ? "headline-flash" : ""
                  }`}
                >
                  stop scrolling
                </span>
              </h1>
              <p
                className="hero-in mt-5 text-xl font-semibold text-brand-300 sm:text-2xl"
                style={{ animationDelay: "0.24s" }}
              >
                <span
                  key={`tag-${headlineClicks}`}
                  className={headlineClicks > 0 ? "tagline-flash" : ""}
                >
                  Where Quality Meets Creativity.
                </span>
              </p>
            </div>

            {/* Real-estate cursor: a little house badge that follows the mouse over the headline */}
            <div
              ref={cursorRef}
              aria-hidden="true"
              className={`pointer-events-none fixed left-0 top-0 z-50 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-400 text-white shadow-xl shadow-brand-600/40 ${
                cursorVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transition: "opacity 0.2s ease, left 0.12s ease-out, top 0.12s ease-out" }}
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 11.5L12 4l9 7.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 10v9.5h13V10" />
                <rect x="10" y="14" width="4" height="5.5" rx="0.5" />
              </svg>
            </div>
            <p
              className="hero-in mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
              style={{ animationDelay: "0.32s" }}
            >
              Pixel Estate Media turns raw property photos, videos, and floor
              plans into polished, market-ready assets. Expert human editors, a
              quality promise on every order, and turnaround fast enough to keep
              your listings moving.
            </p>
            {/* Morphing CTAs — on click they grow, turn pill-shaped, swap text, then scroll */}
            <div className="hero-in mt-9 flex flex-wrap justify-center gap-4" style={{ animationDelay: "0.42s" }}>
              <button
                type="button"
                onClick={() => {
                  if (cta) return;
                  setCta("started");
                  window.setTimeout(() => {
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    window.setTimeout(() => setCta(null), 700);
                  }, 850);
                }}
                className={`px-8 py-3.5 text-base font-semibold shadow-lg transition-all duration-500 ${
                  cta === "started"
                    ? "scale-110 rounded-full bg-brand-400 text-ink shadow-brand-400/40"
                    : "cta-flicker rounded-xl bg-brand-600 text-white shadow-brand-600/30 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
                }`}
              >
                {cta === "started" ? "✓ Let's go!" : "Get Started"}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (cta) return;
                  setCta("samples");
                  window.setTimeout(() => {
                    document.querySelector("#samples")?.scrollIntoView({ behavior: "smooth" });
                    window.setTimeout(() => setCta(null), 700);
                  }, 850);
                }}
                className={`border px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-500 ${
                  cta === "samples"
                    ? "scale-110 rounded-full border-brand-300 bg-brand-400/90 text-ink"
                    : "rounded-xl border-white/30 bg-white/10 hover:-translate-y-1 hover:border-brand-400/60 hover:bg-white/20"
                }`}
              >
                {cta === "samples" ? "✓ See the magic" : "View Samples"}
              </button>
            </div>
            {/* Animated stats — count-up on load, lift on hover, bounce on tap */}
            <dl className="hero-in mx-auto mt-10 grid max-w-md grid-cols-3 gap-6" style={{ animationDelay: "0.52s" }}>
              {[
                { label: "Standard turnaround", count: 24, suffix: "h", free: false },
                { label: "Revision rounds*", count: null, suffix: "", free: true },
                { label: "Quality-checked", count: 100, suffix: "%", free: false },
              ].map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setStatPulse(i);
                    window.setTimeout(() => setStatPulse(null), 650);
                  }}
                  className="group cursor-pointer rounded-2xl px-2 py-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/5"
                  aria-label={`${s.label} — tap to animate`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd
                    className={`text-2xl font-extrabold text-white transition-colors duration-300 group-hover:text-brand-300 ${
                      statPulse === i ? "stat-bounce" : ""
                    }`}
                  >
                    {s.free ? (
                      <span className="flip-in">Free</span>
                    ) : (
                      <CountUp value={s.count ?? 0} suffix={s.suffix} reducedMotion={reducedMotion} />
                    )}
                  </dd>
                  <dd className="mt-1 text-xs text-slate-300">{s.label}</dd>
                </button>
              ))}
            </dl>
            <p className="hero-in mt-3 text-xs text-slate-400" style={{ animationDelay: "0.56s" }}>
              *PLACEHOLDER stats — replace with Eman&apos;s confirmed SLA figures.
            </p>
          </div>

          {/* Prev / next arrows */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => goTo(index - 1)}
            className="absolute left-4 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-brand-950/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-brand-600 sm:left-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => goTo(index + 1)}
            className="absolute right-4 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-brand-950/50 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-brand-600 sm:right-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots with animated progress on the active one */}
          <div className="absolute bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
                  i === index ? "w-10 bg-white/30" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              >
                {i === index && !reducedMotion && (
                  <span
                    key={index}
                    className="absolute inset-y-0 left-0 rounded-full bg-brand-400"
                    style={{ animation: `slide-progress ${SLIDE_MS}ms linear forwards` }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Stylized room drawn in pure SVG (vibrant "edited" / dull "before" variants).
 * Kept for the BeforeAfter sliders in the Samples section.
 */
export function RoomIllustration({ variant }: { variant: "before" | "edited" }) {
  const edited = variant === "edited";
  const sky = edited ? "#7DD3FC" : "#B9C4D4";
  const wall = edited ? "#FFF7E8" : "#D9D4C7";
  const floor = edited ? "#C9A06B" : "#8F8578";
  const sun = edited ? "#FDE047" : "#C7CDD8";
  const grass = edited ? "#86EFAC" : "#9AA392";
  return (
    <svg
      viewBox="0 0 600 400"
      className="block h-auto w-full"
      role="img"
      aria-label={edited ? "Edited property photo illustration" : "Unedited property photo illustration"}
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky} />
          <stop offset="100%" stopColor={edited ? "#E0F2FE" : "#D3DAE3"} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="400" fill={`url(#sky-${variant})`} />
      <circle cx="480" cy="80" r="36" fill={sun} opacity={edited ? 1 : 0.6} />
      {edited && (
        <>
          <circle cx="140" cy="70" r="14" fill="#FFFFFF" opacity="0.9" />
          <circle cx="170" cy="62" r="18" fill="#FFFFFF" opacity="0.9" />
          <circle cx="200" cy="70" r="13" fill="#FFFFFF" opacity="0.9" />
        </>
      )}
      <rect x="0" y="300" width="600" height="100" fill={grass} />
      {/* house */}
      <rect x="170" y="170" width="260" height="140" fill={edited ? "#FDF6E9" : "#CFC9BC"} />
      <polygon points="150,175 300,90 450,175" fill={edited ? "#B45309" : "#8A8274"} />
      <rect x="285" y="250" width="34" height="60" fill={edited ? "#92400E" : "#6E6759"} />
      <rect x="200" y="210" width="52" height="44" fill={edited ? "#BAE6FD" : "#AEB6C2"} stroke={edited ? "#081830" : "#5C564A"} strokeWidth="4" />
      <rect x="350" y="210" width="52" height="44" fill={edited ? "#BAE6FD" : "#AEB6C2"} stroke={edited ? "#081830" : "#5C564A"} strokeWidth="4" />
      {/* lawn path */}
      <polygon points="300,310 330,310 360,400 270,400" fill={edited ? "#E7E5E4" : "#7E776B"} />
      {/* trees */}
      <rect x="90" y="240" width="18" height="70" fill={edited ? "#92400E" : "#6E6759"} />
      <circle cx="99" cy="215" r="42" fill={edited ? "#4ADE80" : "#8B9386"} />
      <rect x="495" y="250" width="16" height="60" fill={edited ? "#92400E" : "#6E6759"} />
      <circle cx="503" cy="228" r="34" fill={edited ? "#4ADE80" : "#8B9386"} />
      {!edited && <rect x="0" y="0" width="600" height="400" fill="#475569" opacity="0.25" />}
    </svg>
  );
}
