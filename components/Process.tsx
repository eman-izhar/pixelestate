"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const STEPS = [
  {
    num: "01",
    title: "Upload your media",
    description:
      "Drop raw photos, video, or sketches into your private portal — from any device, at any hour. Add your style notes once; we remember them for every order after.",
  },
  {
    num: "02",
    title: "We edit to spec",
    description:
      "Your dedicated editing team applies your preferences, refines every frame by hand, and runs a final quality check before anything leaves our desk.",
  },
  {
    num: "03",
    title: "Download & deliver",
    description:
      "Finished files land in your inbox and portal, named and organized the way you like. Need a tweak? Revisions come back fast and free.",
  },
];

/**
 * How it works — scroll-driven infographic timeline.
 * Step 1 appears first. As the visitor scrolls, a horizontal line draws
 * from step 1 toward step 2, step 2 reveals when the line reaches it,
 * then the line continues to step 3 and step 3 reveals. The line's
 * glowing head dot travels with the fill. Motion is gentle: steps fade
 * + rise a little, the number boxes lift slightly when they activate.
 * On mobile (steps stacked) the line is hidden and the same scroll
 * progress reveals the steps one by one. Reduced motion: everything
 * visible at once, line full, no scroll animation.
 * Copy unchanged from the previous Process section.
 */
export default function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    if (reduced) {
      setProgress(1);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    let raf = 0;
    const compute = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section first enters the viewport, 1 once it has
      // scrolled most of the way through — so the line finishes just
      // as step 3 comes into view.
      const p = (vh - rect.top) / (rect.height + vh * 0.3);
      const next = Math.min(1, Math.max(0, p));
      setProgress((prev) => (Math.abs(next - prev) < 0.005 ? prev : next));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll points where each step switches on. Step 1 is on almost
  // immediately; step 2 when the line is halfway across; step 3 near full.
  const thresholds = [0.05, 0.45, 0.85];
  // Line fill: 0% at the first threshold, 100% at the last.
  const fill = Math.min(
    100,
    Math.max(0, ((progress - thresholds[0]) / (thresholds[2] - thresholds[0])) * 100)
  );

  return (
    <section ref={sectionRef} id="process" className="scroll-mt-20 bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From raw files to ready listings in three steps"
            subtitle="No onboarding maze, no software to install. If you can upload a photo, you can use Pixel Estate Media."
          />
        </Reveal>

        <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* Base line + scroll-driven fill + travelling glow dot (desktop only) */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-0.5 md:block">
            <div className="absolute inset-0 bg-white/10" />
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-600 via-brand-400 to-brand-300"
              style={{ width: `${fill}%` }}
            />
            {fill > 2 && fill < 99 && (
              <div
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300 shadow-[0_0_16px_rgba(88,184,216,0.9)]"
                style={{ left: `${fill}%` }}
              />
            )}
          </div>

          {STEPS.map((s, i) => {
            const active = reducedMotion || progress >= thresholds[i];
            return (
              <div
                key={s.num}
                className="relative text-center md:px-6"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? "translateY(0)" : "translateY(24px)",
                  transition: reducedMotion
                    ? "none"
                    : "opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div
                  className={`relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 text-lg font-extrabold text-white transition-all duration-500 ${
                    active
                      ? "scale-105 shadow-lg shadow-brand-400/30"
                      : "scale-95 shadow-lg shadow-brand-600/25"
                  }`}
                >
                  {s.num}
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-300">{s.description}</p>
              </div>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 text-center">
            <a
              href="#contact"
              className="inline-block rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl"
            >
              Start Your First Order
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
