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
 * How it works — PINNED scroll infographic timeline.
 * On desktop the section is a tall scroll track (300vh) with a sticky
 * viewport: when you enter the section the screen fixes in place, and
 * as you keep scrolling, step 1 is already there, a horizontal line
 * draws toward step 2, step 2 appears when the line reaches it, then
 * the line continues to step 3 and step 3 appears. Only after that
 * does the screen release and the page continue to the stats band.
 * On mobile the sticky pin is off (a tall stacked layout would clip
 * inside a fixed viewport), so the same scroll progress simply reveals
 * the steps one by one as you scroll through the section normally.
 * Motion is gentle: steps fade + rise a little, number boxes lift
 * slightly when they activate, the line's glowing head dot travels
 * with the fill. Reduced motion: everything visible at once, line full.
 * Copy unchanged from the previous Process section.
 * Sticky lesson (from the Why section): never put overflow-hidden on
 * the scroll track itself — only on the sticky viewport.
 */
export default function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [pinned, setPinned] = useState(false);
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
      const total = rect.height - vh;
      // Pinned track: 0 when the track top hits the viewport top
      // (pin starts), 1 when the track bottom hits the viewport
      // bottom (pin releases). Before the pin, progress stays 0.
      const p = total > 0 ? -rect.top / total : 1;
      const next = Math.min(1, Math.max(0, p));
      setProgress((prev) => (Math.abs(next - prev) < 0.005 ? prev : next));
      // Pin gate: step 1's threshold is 0, so without this it was visible
      // before the pin — while the sticky viewport was still scrolling in
      // from the bottom on a mid-morph background (white step text on a
      // still-light background = the "How it works" glitch). Steps only
      // switch on once the track top has reached the viewport top.
      const pin = rect.top <= 0;
      setPinned((prev) => (prev === pin ? prev : pin));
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

  // Step 1 is on from the moment you enter the section; step 2 when
  // the line is about halfway across; step 3 near the end of the pin.
  const thresholds = [0, 0.35, 0.65];
  // Line fill: 0% at the start, 100% when step 3 switches on.
  const fill = Math.min(100, Math.max(0, (progress / thresholds[2]) * 100));
  const ctaActive = reducedMotion || progress >= 0.72;

  return (
    <section ref={sectionRef} id="process" className="relative scroll-mt-20 bg-brand-950 md:h-[240vh]">
      <div className="flex flex-col justify-center py-20 sm:py-28 md:sticky md:top-0 md:h-svh md:overflow-hidden md:py-0">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="From raw files to ready listings in three steps"
              subtitle="No onboarding maze, no software to install. If you can upload a photo, you can use Pixel Estate Media."
            />
          </Reveal>

          <div className="relative mt-16 grid gap-10 md:mt-10 md:grid-cols-3 md:gap-6">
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
              const active = reducedMotion || (progress >= thresholds[i] && pinned);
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

          <div
            className="mt-14 text-center md:mt-10"
            style={{
              opacity: ctaActive ? 1 : 0,
              transform: ctaActive ? "translateY(0)" : "translateY(16px)",
              transition: reducedMotion
                ? "none"
                : "opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <a
              href="#contact"
              className="inline-block rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl"
            >
              Start Your First Order
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
