"use client";

import { useEffect, useRef } from "react";

const MAIN_PHOTO =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop";
const SMALL_PHOTO_1 =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop";
const SMALL_PHOTO_2 =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop";

/**
 * Hero — photo-forward like the reference: big real-estate photography
 * collage on the right, headline + CTAs on the left. Dark navy theme.
 * Keeps the staggered entrance + gentle parallax on the collage.
 */
export default function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Gentle parallax on the hero collage only (subtle, rAF-throttled).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        const visual = visualRef.current;
        if (!section || !visual) return;
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0) return; // hero off-screen
        const offset = Math.max(0, -rect.top) * 0.08;
        visual.style.transform = `translateY(${offset.toFixed(1)}px)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950 pb-24 pt-32 sm:pb-32 sm:pt-40"
    >
      {/* decorative blobs — slow drift */}
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-32 top-72 h-80 w-80 rounded-full bg-brand-800/40 blur-3xl" style={{ animationDelay: "-7s" }} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-300">
            <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
            The professional real estate photo and video editing company
          </p>
          <h1
            className="hero-in mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.12s" }}
          >
            Listing-ready media that makes buyers{" "}
            <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
              stop scrolling
            </span>
          </h1>
          <p
            className="hero-in mt-4 text-2xl font-semibold text-brand-300"
            style={{ animationDelay: "0.24s" }}
          >
            Where Quality Meets Creativity.
          </p>
          <p
            className="hero-in mt-4 max-w-xl text-lg leading-relaxed text-slate-300"
            style={{ animationDelay: "0.32s" }}
          >
            Pixel Estate Media turns raw property photos, videos, and floor
            plans into polished, market-ready assets. Expert human editors, a
            quality promise on every order, and turnaround fast enough to keep
            your listings moving.
          </p>
          <div className="hero-in mt-9 flex flex-wrap gap-4" style={{ animationDelay: "0.42s" }}>
            <a
              href="#contact"
              className="rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
            >
              Get Started
            </a>
            <a
              href="#samples"
              className="rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:bg-white/10"
            >
              View Samples
            </a>
          </div>
          <dl className="hero-in mt-12 grid max-w-md grid-cols-3 gap-6" style={{ animationDelay: "0.52s" }}>
            {[
              ["24h", "Standard turnaround"],
              ["Free", "Revision rounds*"],
              ["100%", "Quality-checked"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-extrabold text-white">{v}</dd>
                <dd className="mt-1 text-xs text-slate-400">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="hero-in mt-3 text-xs text-slate-500" style={{ animationDelay: "0.56s" }}>
            *PLACEHOLDER stats — replace with Eman&apos;s confirmed SLA figures.
          </p>
        </div>

        {/* Photo collage with gentle parallax */}
        <div
          ref={visualRef}
          className="hero-in relative will-change-transform"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="relative pb-10 pl-6 pr-2 pt-6 sm:pl-10">
            {/* main photo */}
            <img
              src={MAIN_PHOTO}
              alt="Luxury home exterior at dusk, professionally edited"
              loading="eager"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-black/50 ring-1 ring-white/10"
            />
            {/* small overlapping photo — interior */}
            <img
              src={SMALL_PHOTO_1}
              alt="Bright staged living room interior"
              loading="lazy"
              className="absolute -bottom-0 left-0 w-44 rotate-[-4deg] rounded-2xl object-cover shadow-xl shadow-black/40 ring-1 ring-white/15 sm:w-56"
              style={{ aspectRatio: "1 / 1" }}
            />
            {/* small overlapping photo — twilight exterior */}
            <img
              src={SMALL_PHOTO_2}
              alt="Modern villa with pool at twilight"
              loading="lazy"
              className="absolute -top-0 right-0 w-40 rotate-[3deg] rounded-2xl object-cover shadow-xl shadow-black/40 ring-1 ring-white/15 sm:w-52"
              style={{ aspectRatio: "4 / 3" }}
            />
            {/* floating badge */}
            <div className="absolute bottom-14 right-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-xl shadow-black/30 sm:right-8">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />
                </svg>
              </span>
              24h turnaround
            </div>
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
