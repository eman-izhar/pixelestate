"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import BlendSection from "./BlendSection";
import Reveal from "./Reveal";

type SubService = { title: string; description: string };

type Solution = {
  tab: string;
  href: string;
  headline: string;
  description: string;
  items: SubService[];
  photos: { src: string; alt: string }[];
  icon: React.ReactNode;
};

const photo = (id: string, alt: string) => ({
  src: `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`,
  alt,
});

const SOLUTIONS: Solution[] = [
  {
    tab: "Photo Editing",
    href: "/photo-editing",
    headline: "Listing-ready photos, every single frame",
    description:
      "Send us the shots straight out of the camera — single exposures, brackets, flash blends, whatever you shot. We send them back balanced and true to life, ready for any portal or screen.",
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
    photos: [
      photo("photo-1600585154340-be6161a56a0c", "Modern home exterior, professionally edited"),
      photo("photo-1560185127-6ed189bf02f4", "House exterior with manicured lawn"),
      photo("photo-1568605114967-8130f3a36994", "Suburban home exterior at golden hour"),
      photo("photo-1570129477492-45c003edd2be", "Classic two-story home exterior"),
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
    photos: [
      photo("photo-1560448204-e02f11c3d0e2", "Bright apartment interior with open-plan layout"),
      photo("photo-1522708323590-d24dbb6b0267", "Modern apartment living area"),
      photo("photo-1502672260266-1c1ef2d93688", "Apartment interior with clear room flow"),
      photo("photo-1493809842364-78817add7ffb", "Open living room with defined spaces"),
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
      "Send us your footage and we cut it like a film — walkthroughs and reels paced, graded, and captioned for each platform, from YouTube to Instagram.",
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
    photos: [
      photo("photo-1586023492125-27b2c045efd7", "Styled living room corner with designer chair"),
      photo("photo-1598928506311-c55ded91a20c", "Living room with sofa and natural light"),
      photo("photo-1616594039964-ae9021a400a0", "Calm bedroom with soft tones"),
      photo("photo-1600210492486-724fe5c67fb0", "Warm modern interior with wood details"),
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
      "We furnish your vacant rooms so buyers can picture themselves living there — realistic interiors, styled to the listing, no moving trucks needed.",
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
    photos: [
      photo("photo-1618221195710-dd6b41faaea6", "Luxury staged living room"),
      photo("photo-1600566753086-00f18fb6b3ea", "Staged bedroom with designer bedding"),
      photo("photo-1600573472550-8090b5e0745e", "Staged family home with pool"),
      photo("photo-1600047509807-ba8f99d2cdde", "Bright staged living room"),
    ],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2.6 5.6 6 .7-4.5 4.1 1.2 5.9L12 15.4 6.7 18.3l1.2-5.9L3.4 8.3l6-.7L12 2z" />
      </svg>
    ),
  },
];

const ROTATE_MS = 3500;

/**
 * Auto-rotating photo panel — NOT a slider: no arrows, no dragging.
 * Crossfades between photos + slow Ken Burns zoom on the active photo,
 * with small subtle dots to jump to a photo. Pauses on hover.
 */
function PhotoRotator({ photos, label }: { photos: Solution["photos"]; label: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Reset to the first photo whenever the tab's photos change.
  useEffect(() => {
    setIndex(0);
  }, [photos]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, ROTATE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, reducedMotion, photos]);

  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-black/20 ring-1 ring-brand-950/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {photos.map((p, i) => (
        <img
          key={p.src}
          src={p.src}
          alt={p.alt}
          loading="lazy"
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
            i === index ? "z-10 opacity-100" : "z-0 opacity-0"
          } ${i === index && !reducedMotion ? "kenburns" : ""}`}
        />
      ))}
      {/* subtle bottom dots */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            aria-label={`Show ${label} photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const solution = SOLUTIONS[active];

  return (
    <BlendSection id="services" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What We Deliver"
            title="Every asset your listing needs, under one roof"
            subtitle="Four things we do, all to the same standard. Pick a tab and see exactly what you get for each one."
            blend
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
                    : "border hover:border-brand-600/50"
                }`}
                style={
                  active === i
                    ? undefined
                    : {
                        borderColor: "var(--line)",
                        backgroundColor: "var(--chip)",
                        color: "var(--ink)",
                      }
                }
              >
                {s.icon}
                {s.tab}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Active panel — two columns: text left, auto-rotating photos right */}
        <Reveal delay={200}>
        <div key={active} className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: text */}
          <div>
            <h3
              className="panel-in text-2xl font-extrabold sm:text-3xl"
              style={{ animationDelay: "0ms", color: "var(--ink)" }}
            >
              {solution.headline}
            </h3>
            <p
              className="panel-in mt-4 leading-relaxed"
              style={{ animationDelay: "90ms", color: "var(--ink-soft)" }}
            >
              {solution.description}
            </p>
            <ul className="mt-7 space-y-4">
              {solution.items.map((item, i) => (
                <li
                  key={item.title}
                  className="panel-in flex items-start gap-3"
                  style={{ animationDelay: `${170 + i * 90}ms` }}
                >
                  <span
                    className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: "rgba(88, 184, 216, 0.16)", color: "var(--ink-accent)" }}
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>
                    <span className="font-bold" style={{ color: "var(--ink)" }}>{item.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{item.description}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="panel-in mt-8 flex flex-wrap items-center gap-6" style={{ animationDelay: "540ms" }}>
              <a
                href={solution.href}
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-brand-600"
                style={{ color: "var(--ink-accent)" }}
              >
                Learn more
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-brand-600"
                style={{ color: "var(--ink)" }}
              >
                Start an order
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: auto-rotating photos */}
          <div className="panel-zoom" style={{ animationDelay: "120ms" }}>
            <PhotoRotator photos={solution.photos} label={solution.tab} />
          </div>
        </div>
        </Reveal>
      </div>
    </BlendSection>
  );
}
