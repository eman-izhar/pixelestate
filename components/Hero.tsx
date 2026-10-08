"use client";

import { useEffect, useRef } from "react";
import BeforeAfter from "./BeforeAfter";

/**
 * Hero — real brand tagline + descriptor, staggered entrance animation,
 * gentle parallax on the visual only. Pure CSS/SVG imagery (works offline).
 */
export default function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Gentle parallax on the hero visual only (subtle, rAF-throttled).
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
      className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pb-20 pt-32 sm:pb-28 sm:pt-40"
    >
      {/* decorative blobs — slow drift */}
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-100 blur-3xl" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-32 top-72 h-80 w-80 rounded-full bg-brand-50 blur-3xl" style={{ animationDelay: "-7s" }} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
            The professional real estate photo and video editing company
          </p>
          <h1
            className="hero-in mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.12s" }}
          >
            Listing-ready media that makes buyers{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
              stop scrolling
            </span>
          </h1>
          <p
            className="hero-in mt-4 text-2xl font-semibold text-brand-600"
            style={{ animationDelay: "0.24s" }}
          >
            Where Quality Meets Creativity.
          </p>
          <p
            className="hero-in mt-4 max-w-xl text-lg leading-relaxed text-slate-600"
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
              className="rounded-xl border-2 border-brand-200 bg-white px-8 py-3.5 text-base font-semibold text-brand-700 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400 hover:bg-brand-50"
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
                <dd className="text-2xl font-extrabold text-ink">{v}</dd>
                <dd className="mt-1 text-xs text-slate-500">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="hero-in mt-3 text-xs text-slate-400" style={{ animationDelay: "0.56s" }}>
            *PLACEHOLDER stats — replace with Eman&apos;s confirmed SLA figures.
          </p>
        </div>

        {/* CSS/SVG hero visual with gentle parallax */}
        <div
          ref={visualRef}
          className="hero-in relative will-change-transform"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-2xl shadow-brand-900/10 transition-transform duration-500 hover:-translate-y-1.5">
            <RoomIllustration variant="edited" />
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-bold text-ink">Maple Street Residence</p>
                <p className="text-xs text-slate-500">HDR blend · sky replacement · declutter</p>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                Delivered in 18h
              </span>
            </div>
            <div className="absolute left-4 top-4 rounded-lg bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              Before → After
            </div>
          </div>
          <div aria-hidden="true" className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-3xl bg-brand-100" />
        </div>
      </div>
    </section>
  );
}

/** Stylized room drawn in pure SVG (vibrant "edited" / dull "before" variants). */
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
