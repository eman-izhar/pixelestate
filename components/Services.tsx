"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type SubService = { title: string; description: string };

type Solution = {
  tab: string;
  href: string;
  headline: string;
  description: string;
  items: SubService[];
  icon: React.ReactNode;
};

const SOLUTIONS: Solution[] = [
  {
    tab: "Photo Editing",
    href: "/photo-editing",
    headline: "Listing-ready photos, every single frame",
    description:
      "Send us straight-out-of-camera shots — single exposures, brackets, or flash blends. Our editors return balanced, vibrant, true-to-life images that hold up on every portal and screen.",
    items: [
      {
        title: "Photo Enhancement",
        description: "HDR blending, exposure balancing, and color correction that keeps whites white and rooms bright without looking over-processed.",
      },
      {
        title: "Virtual Twilight",
        description: "The warm glow of dusk without the dusk shoot. We convert daylight exteriors into rich, inviting twilight scenes.",
      },
      {
        title: "Sky Replacement",
        description: "Grey skies swapped for clean blue ones, lawns freshened — exteriors that look like the best day of the year.",
      },
      {
        title: "Declutter & Object Removal",
        description: "Bins, cords, reflections, blemishes — visual distractions removed so buyers see the space, not the stuff.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="10" r="1.8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 18l5-5 3 3 2.5-2.5L21 18" />
      </svg>
    ),
  },
  {
    tab: "Floor Plans",
    href: "/floor-plans",
    headline: "Plans buyers can read at a glance",
    description:
      "From a phone scan, a hand sketch, or site measurements — we draw clean, accurate, on-brand floor plans that make every listing easier to understand.",
    items: [
      {
        title: "2D Floor Plans",
        description: "Crisp, dimensioned layouts in your brand style — the clarity buyers expect, ready for portals and brochures.",
      },
      {
        title: "3D Floor Plans",
        description: "Layouts with depth and furniture context, so buyers feel the flow of the home before they ever visit.",
      },
      {
        title: "Plans from Any Input",
        description: "Sketches, photos, LiDAR scans, or measurements — send what you have, we handle the drawing.",
      },
      {
        title: "Branded Styling",
        description: "Your colors, your fonts, your labels. Every plan leaves our studio looking like it came from yours.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9V5a1 1 0 011-1h4M20 15v4a1 1 0 01-1 1h-4M4 9h7v11H5a1 1 0 01-1-1V9zM11 9h9v6h-9" />
      </svg>
    ),
  },
  {
    tab: "Video Editing",
    href: "/video-editing",
    headline: "Property films that hold attention",
    description:
      "Your footage, cut like cinema. We edit walkthroughs and reels with pacing, color, music, and captions built for each platform — from YouTube to Instagram.",
    items: [
      {
        title: "Walkthrough Edits",
        description: "Smooth, well-paced property tours with professional color grading and clean transitions.",
      },
      {
        title: "Social Media Reels",
        description: "Vertical cuts with hooks, captions, and trending-style pacing — made to stop thumbs, not just inform.",
      },
      {
        title: "Cinematic Color & Sound",
        description: "Graded footage, licensed music, and mixed audio that make mid-range shoots feel premium.",
      },
      {
        title: "Branded Intros & Captions",
        description: "Your logo, your agent details, burned-in captions — every video unmistakably yours.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 10l5-2.5v9L16 14" />
      </svg>
    ),
  },
  {
    tab: "3D & Staging",
    href: "/3d-staging",
    headline: "Empty rooms, fully imagined",
    description:
      "Help buyers picture themselves at home. Our designers furnish vacant spaces with photorealistic, on-trend interiors — no moving trucks required.",
    items: [
      {
        title: "Virtual Staging",
        description: "Realistic furniture and décor placed into empty rooms, styled to match the listing's price point and audience.",
      },
      {
        title: "Virtual Renovation",
        description: "Show a dated kitchen or bath with fresh finishes — help buyers see potential instead of projects.",
      },
      {
        title: "360° Virtual Tours",
        description: "Immersive tours buyers can walk through from their couch, keeping your listings open around the clock.",
      },
      {
        title: "Exterior Enhancements",
        description: "Twilight conversions, lawn repair, and façade polish that give curb appeal a second chance.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2.6 5.6 6 .7-4.5 4.1 1.2 5.9L12 15.4 6.7 18.3l1.2-5.9L3.4 8.3l6-.7L12 2z" />
      </svg>
    ),
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const solution = SOLUTIONS[active];

  return (
    <section id="services" className="scroll-mt-20 bg-brand-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Solutions"
            title="Every asset your listing needs, under one roof"
            subtitle="Four specialties, one quality standard — pick a tab to see exactly what each one covers."
          />
        </Reveal>

        {/* Tabs */}
        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {SOLUTIONS.map((s, i) => (
              <button
                key={s.tab}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active === i
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                    : "border border-white/15 bg-white/5 text-slate-200 hover:border-brand-400/50 hover:bg-white/10"
                }`}
              >
                {s.icon}
                {s.tab}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Active panel */}
        <div key={active} className="panel-in mt-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <div>
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">{solution.headline}</h3>
              <p className="mt-4 leading-relaxed text-slate-300">{solution.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 font-semibold text-brand-400 transition-colors hover:text-brand-300"
                >
                  Start an order
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a
                  href={solution.href}
                  className="inline-flex items-center gap-2 font-semibold text-slate-200 transition-colors hover:text-brand-300"
                >
                  Learn more
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {solution.items.map((item, i) => (
                <li
                  key={item.title}
                  className="panel-in rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-black/30"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <h4 className="font-bold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
