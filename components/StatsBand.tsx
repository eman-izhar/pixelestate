"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

// PLACEHOLDER stats — replace each value/label with Eman's confirmed numbers.
const STATS = [
  { value: 24, suffix: "h", label: "Standard turnaround" }, // PLACEHOLDER
  { value: 98, suffix: "%", label: "Client satisfaction" }, // PLACEHOLDER
  { value: 500, suffix: "k+", label: "Images edited" }, // PLACEHOLDER
  { value: 40, suffix: "+", label: "Photography partners" }, // PLACEHOLDER
];

/** Counts 1 → value once `started` flips on, eased; instant for reduced motion. */
function CountUp({ value, suffix, started, reducedMotion }: {
  value: number;
  suffix: string;
  started: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(1);
  useEffect(() => {
    if (!started) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = Math.min(2400, 1200 + value * 2);
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.max(1, Math.round(1 + eased * (value - 1))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, reducedMotion, value]);
  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export default function StatsBand() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const el = gridRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // No side glows: the old side blobs were taller than this band, so the
  // band's edges clipped them into hard rectangles with sharp corners.
  // Glowing line (desktop only): a single horizontal track runs across
  // the whole band above the numbers and draws left → right as the
  // count-ups start, with one glowing dot centred over each stat.
  // Each dot sits inside its own stat cell, so it stays exactly centred
  // over its number no matter the grid gap. On mobile (2-column grid)
  // the line is hidden — a horizontal line cannot link a 2×2 grid
  // without crossing rows — and the stats keep their count-up.
  const lineWidth = reducedMotion ? "100%" : started ? "100%" : "0%";

  return (
    <section className="py-16 sm:py-20" style={{ backgroundImage: "linear-gradient(to bottom, #040D1C 0%, #E3F2FA 180px, #E3F2FA calc(100% - 180px), #081830 100%)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={gridRef} className="relative">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[5px] hidden lg:block">
            <div className="absolute inset-x-0 h-0.5 bg-brand-950/10" />
            <div
              className="absolute inset-y-0 left-0 h-0.5 bg-gradient-to-r from-brand-800 via-brand-600 to-brand-400 shadow-[0_0_12px_rgba(27,90,138,0.5)]"
              style={{
                width: lineWidth,
                transition: reducedMotion ? "none" : "width 1.6s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <div className="relative lg:pt-8">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-brand-600 shadow-[0_0_14px_rgba(27,90,138,0.6)] lg:block"
                  />
                  <p className="bg-gradient-to-r from-brand-800 to-brand-600 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                    <CountUp value={s.value} suffix={s.suffix} started={started} reducedMotion={reducedMotion} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-600">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
