"use client";

import { useEffect, useRef, useState } from "react";

const REASONS = [
  {
    title: "Turnaround you can schedule around",
    description:
      "24-hour standard turnaround, faster on rush. We publish delivery windows — and hit them.",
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
      "Smart tools for speed, trained editors for the finish. Machine consistency with a human eye.",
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
      "Upload from anywhere, get organized downloads back. No retraining your team.",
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
      "A dedicated contact who learns your style. Answers from people, not a ticket queue.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        <circle cx="10" cy="7" r="4" />
      </svg>
    ),
  },
];

/**
 * Why section — pinned + scroll-driven (approved from the artifact preview):
 * 1. Giant "WHY PIXEL ESTATE MEDIA?" appears first, huge, inside the margins.
 * 2. The section stays pinned (sticky viewport) while the user scrolls through it.
 * 3. The heading settles smaller at the top and STAYS visible the whole time.
 * 4. Cards appear one by one, scrubbed by scroll progress, with a 3D flip-up;
 *    inside each card: icon first, then title, then description.
 * 5. Once all cards are in, the section releases and the page scrolls on.
 * Reduced motion: plain static section, everything visible immediately.
 */
export default function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const p =
        total > 0
          ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total))
          : 1;
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Heading: one line, 5.5vw at progress 0, settles to ~3.85vw by progress 0.2, stays.
  // Font-size (not transform scale) so the layout shrinks too — no empty gap.
  const headT = reduced ? 1 : Math.min(1, progress / 0.2);
  const headVw = 5.5 * (1 - 0.3 * headT);

  // Background: smoothly blends across the whole journey — starts at brand-900
  // (exactly the previous section's bottom color, so no line at the top),
  // goes to a little dark blue while pinned, then eases to brand-950
  // (exactly the next section's top color, so no line at the bottom either).
  const bgRamp = reduced ? 1 : Math.min(1, progress / 0.25);
  const bgOut = reduced ? 0 : Math.min(1, Math.max(0, (progress - 0.8) / 0.2));
  const mix = (a: number, b: number, c: number) =>
    Math.round(a + (b - a) * bgRamp + (c - b) * bgOut);
  const bg = `rgb(${mix(8, 14, 4)}, ${mix(24, 51, 13)}, ${mix(48, 85, 28)})`;

  // Card i reveals across [0.2 + i*0.2, +0.15], one by one.
  const cardP = (i: number) => {
    if (reduced) return 1;
    const start = 0.2 + i * 0.2;
    return Math.min(1, Math.max(0, (progress - start) / 0.15));
  };

  const revealed = REASONS.filter((_, i) => cardP(i) >= 1).length;

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative scroll-mt-20"
      style={{
        backgroundColor: bg,
        ...(reduced ? {} : { height: "320vh" }),
      }}
    >
      {/* Screen-reader heading (the giant text is decorative) */}
      <h2 className="sr-only">
        Why Pixel Estate Media — An editing partner built for busy photo teams
      </h2>

      <div
        className={
          reduced
            ? "relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
            : "sticky top-0 flex h-svh flex-col justify-center overflow-hidden"
        }
      >
        {/* Pinned giant heading — one line, always visible, settles smaller on scroll */}
        <div aria-hidden="true" className="relative w-full px-4 text-center">
          <p
            className="whitespace-nowrap font-extrabold uppercase leading-[0.92] tracking-tight text-white"
            style={{ fontSize: `${headVw}vw` }}
          >
            Why Pixel Estate Media?
          </p>
        </div>

        {/* Supporting line */}
        <p className="relative mx-auto mt-4 max-w-2xl px-4 text-center text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-base">
          Volume without the quality drop. Deadlines without the drama.
          Here&apos;s how we make outsourcing feel like an in-house team.
        </p>

        {/* Cards — one by one, 3D flip-up scrubbed by scroll */}
        <div className="relative mx-auto mt-6 grid w-full max-w-7xl grid-cols-2 gap-3 px-4 sm:mt-10 sm:gap-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {REASONS.map((r, i) => {
            const p = cardP(i);
            const iconP = Math.min(1, Math.max(0, (p - 0.1) / 0.5));
            const titleP = Math.min(1, Math.max(0, (p - 0.3) / 0.5));
            const descP = Math.min(1, Math.max(0, (p - 0.5) / 0.5));
            return (
              <article
                key={r.title}
                className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-sm transition-colors duration-300 hover:border-brand-400/40 hover:shadow-xl hover:shadow-black/40 sm:p-7"
                style={{
                  opacity: p,
                  transform: `perspective(1000px) rotateX(${(1 - p) * 55}deg) translateY(${(1 - p) * 50}px) scale(${0.94 + 0.06 * p})`,
                  visibility: p <= 0 ? "hidden" : "visible",
                }}
              >
                {/* Icon first */}
                <div
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-brand-300 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-brand-400 group-hover:text-white group-hover:shadow-md group-hover:shadow-brand-600/25 sm:h-14 sm:w-14"
                  style={{
                    opacity: iconP,
                    transform: `scale(${0.5 + 0.5 * iconP})`,
                  }}
                >
                  {r.icon}
                </div>
                {/* Title next */}
                <h3
                  className="mt-3 text-sm font-bold text-white sm:mt-5 sm:text-lg"
                  style={{
                    opacity: titleP,
                    transform: `translateY(${(1 - titleP) * 12}px)`,
                  }}
                >
                  {r.title}
                </h3>
                {/* Description last */}
                <p
                  className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-sm"
                  style={{
                    opacity: descP,
                    transform: `translateY(${(1 - descP) * 12}px)`,
                  }}
                >
                  {r.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Progress bar + counter + scroll hint (pinned mode only) */}
        {!reduced && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              {progress < 0.05
                ? "Scroll to reveal ↓"
                : `${String(revealed).padStart(2, "0")} / 04`}
            </p>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-brand-400"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
