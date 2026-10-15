"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

const REASONS = [
  {
    title: "Turnaround you can schedule around",
    description:
      "Standard orders come back within 24 hours, and rush orders even faster. We publish our delivery windows and hit them — your listing calendar never waits on us.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
  {
    title: "Expert eyes on every frame",
    description:
      "Smart tools speed up the routine work, but a trained editor reviews and refines every image. You get machine consistency with a human sense of what sells a room.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="3.2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      </svg>
    ),
  },
  {
    title: "Fits the way you already work",
    description:
      "Upload from your phone, your desktop, or straight from your delivery platform. Simple order portal, clear specs per job, and organized downloads — no retraining your team.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    title: "A real team behind you",
    description:
      "Every account gets a dedicated point of contact who learns your style guide and preferences. Questions get answers from people who know your jobs — not a ticket queue.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        <circle cx="10" cy="7" r="4" />
      </svg>
    ),
  },
];

/**
 * Why section — scroll-triggered sequence:
 * 1. Section scrolls into view → background darkens.
 * 2. Giant full-width "WHY PIXEL ESTATE MEDIA?" in full caps covers the area.
 * 3. It settles into a faint watermark, then the heading + cards appear.
 * 4. Inside each card: icon pops in first, then title, then description — one by one.
 * Reduced motion: everything is visible immediately, no sequence.
 */
export default function WhyChooseUs() {
  const [entered, setEntered] = useState(false);
  const [settled, setSettled] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntered(true);
      setSettled(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!entered || settled) return;
    const t = window.setTimeout(() => setSettled(true), 1500);
    return () => window.clearTimeout(t);
  }, [entered, settled]);

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-brand-900 via-brand-800/40 to-brand-950 py-20 sm:py-28"
    >
      {/* Fully dark wash while the giant text is on screen, fades back after */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 bg-[#010409] transition-opacity duration-800 ${
          entered && !settled ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Giant full-caps statement — as big as possible while staying strictly
          inside the margins (3 lines, 12vw, no overflow), then settles into
          a faint watermark behind the cards */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-1/2 z-0 -translate-y-1/2 whitespace-nowrap text-center transition-all duration-1000 ${
          entered && !settled
            ? "scale-100 opacity-100"
            : entered
              ? "scale-100 opacity-[0.06]"
              : "scale-95 opacity-0"
        }`}
      >
        <p className="text-[12vw] font-extrabold uppercase leading-[0.92] tracking-tight text-white">
          Why
          <br />
          Pixel Estate
          <br />
          Media?
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading appears after the giant text settles */}
        <div
          className={`transition-all duration-700 ${
            settled ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          <SectionHeading
            eyebrow="Why Pixel Estate Media"
            title="An editing partner built for busy photo teams"
            subtitle="Volume without the quality drop. Deadlines without the drama. Here's how we make outsourcing feel like an in-house team."
          />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => {
            const base = 300 + i * 180;
            return (
              <div key={r.title}>
                <article
                  className={`group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-400/40 hover:shadow-xl hover:shadow-black/40 ${
                    settled ? "why-card-in" : "opacity-0"
                  }`}
                  style={settled ? { animationDelay: `${base}ms` } : undefined}
                >
                  {/* Icon pops in first */}
                  <div
                    className={`grid h-14 w-14 place-items-center rounded-xl bg-white/10 text-brand-300 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-brand-400 group-hover:text-white group-hover:shadow-md group-hover:shadow-brand-600/25 ${
                      settled ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                    style={{ transitionDelay: `${base + 250}ms` }}
                  >
                    {r.icon}
                  </div>
                  {/* Title next */}
                  <h3
                    className={`mt-5 text-lg font-bold text-white transition-all duration-500 ${
                      settled ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                    style={{ transitionDelay: `${base + 400}ms` }}
                  >
                    {r.title}
                  </h3>
                  {/* Description last */}
                  <p
                    className={`mt-3 text-sm leading-relaxed text-slate-300 transition-all duration-500 ${
                      settled ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                    style={{ transitionDelay: `${base + 550}ms` }}
                  >
                    {r.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
