"use client";

import { useState } from "react";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import SectionHeading from "../../components/SectionHeading";
import Reveal from "../../components/Reveal";

const PLANS = [
  {
    name: "Essential",
    price: "$0.99",
    unit: "per photo",
    blurb: "Clean, listing-ready edits for everyday shoots.",
    features: [
      "HDR blending",
      "Exposure & color correction",
      "Perspective straightening",
      "24h turnaround",
    ],
    featured: false,
  },
  {
    name: "Premium",
    price: "$2.49",
    unit: "per photo",
    blurb: "The full polish — exteriors that look like the best day of the year.",
    features: [
      "Everything in Essential",
      "Sky replacement",
      "Lawn & exterior enhancement",
      "Declutter & object removal",
    ],
    featured: true,
  },
  {
    name: "Twilight & Advanced",
    price: "$4.99",
    unit: "per photo",
    blurb: "Show-stopping edits for premium listings, delivered first.",
    features: [
      "Everything in Premium",
      "Virtual twilight / day-to-dusk",
      "Virtual renovation touch-ups",
      "Priority 12h turnaround",
    ],
    featured: false,
  },
];

const OTHER_SERVICES = [
  { name: "2D Floor Plans", price: "$15", unit: "per plan" },
  { name: "3D Floor Plans", price: "$35", unit: "per plan" },
  { name: "Video Walkthrough Edit", price: "$29", unit: "per video" },
  { name: "Social Media Reel", price: "$19", unit: "per reel" },
  { name: "Virtual Staging", price: "$29", unit: "per photo" },
  { name: "360° Virtual Tour", price: "$49", unit: "per tour" },
];

const INCLUDED = [
  "Free revision rounds",
  "100% quality-checked",
  "24h standard turnaround",
  "Secure file handling",
  "No subscription required",
];

const FAQS = [
  {
    q: "Do you offer bulk or volume discounts?",
    a: "Yes. If you regularly send 100+ photos a month, reach out and we'll put together a custom rate for your volume. The more you order, the better the per-photo price.",
  },
  {
    q: "How does billing work?",
    a: "Simple: you pay per order, and the invoice follows delivery. For larger orders we may ask for 50% upfront, with the balance due when the finished files land in your inbox.",
  },
  {
    q: "What if I need a revision?",
    a: "Every order includes free revision rounds. Tell us what to adjust — brightness, sky choice, staging style — and the corrected files come back fast, usually within hours.",
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white/[0.03] transition-all duration-300 ${
        open ? "border-brand-400/40 shadow-lg shadow-black/30" : "border-white/10 shadow-sm hover:border-white/20 hover:shadow-md"
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-bold text-white">{q}</span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
            open ? "rotate-45 bg-brand-600 text-white" : "bg-white/10 text-brand-300"
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-relaxed text-slate-300">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHero
        photo="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2400&auto=format&fit=crop"
        alt="Bright modern living room, professionally edited"
        eyebrow="Pricing"
        title="Simple pricing, no surprises."
        subtitle="Clear per-order rates for every service — no subscriptions required, no hidden fees. You only pay for what you order."
      />
      <p className="bg-gradient-to-b from-brand-950 to-brand-900 pb-2 pt-4 text-center text-xs text-slate-500">
        PLACEHOLDER pricing — confirm your real rates and I&apos;ll update them.
      </p>

      {/* Photo editing plans */}
      <section className="bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Photo Editing"
              title="Pick your edit level"
              subtitle="Three tiers for photo editing — from everyday listings to premium showpieces. Every tier is edited by real human editors and quality-checked before delivery."
            />
          </Reveal>
          <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-3">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 100} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                    plan.featured
                      ? "border-brand-400/70 bg-white/[0.06] shadow-xl shadow-brand-600/20"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-400 px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{plan.blurb}</p>
                  <p className="mt-6">
                    <span className="text-5xl font-extrabold tracking-tight text-white">{plan.price}</span>
                    <span className="ml-2 text-sm font-medium text-slate-400">{plan.unit}</span>
                  </p>
                  <ul className="mt-8 flex-1 space-y-3.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-slate-200">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600/30 text-brand-300">
                          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/contact"
                    className={`mt-9 block rounded-xl px-6 py-3.5 text-center text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                      plan.featured
                        ? "bg-brand-400 text-ink shadow-lg shadow-brand-400/30 hover:bg-brand-300"
                        : "border border-white/20 bg-white/5 text-white hover:border-brand-400/60 hover:bg-white/10"
                    }`}
                  >
                    Start an order
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Other Services"
              title="Everything else, priced just as simply"
              subtitle="Floor plans, video, and staging — all billed per project, starting at the rates below."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_SERVICES.map((s, i) => (
              <Reveal key={s.name} delay={i * 70}>
                <article className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25">
                  <h3 className="text-base font-bold text-white">{s.name}</h3>
                  <p className="shrink-0 text-right">
                    <span className="block text-xs text-slate-400">from</span>
                    <span className="text-2xl font-extrabold text-brand-300">{s.price}</span>
                    <span className="ml-1 text-xs text-slate-400">{s.unit}</span>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Every order includes */}
      <section className="bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Every order includes
            </h2>
          </Reveal>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-10 gap-y-4">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600/30 text-brand-300">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Pricing questions, answered"
              subtitle="How billing, discounts, and revisions work."
            />
          </Reveal>
          <div className="mt-12 space-y-4">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 80}>
                <FaqItem
                  q={f.q}
                  a={f.a}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a custom quote?"
        subtitle="High volume, mixed services, or a standing weekly order — tell us what you shoot and we'll build a rate around it."
        ctaText="Get a custom quote"
      />
    </>
  );
}
