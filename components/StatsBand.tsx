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

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-16 sm:py-20">
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand-400/15 blur-3xl" style={{ animationDelay: "-7s" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={gridRef} className="grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div>
                <p className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} started={started} reducedMotion={reducedMotion} />
                </p>
                <p className="mt-2 text-sm font-medium text-slate-300">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
