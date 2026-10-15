"use client";

import { useState } from "react";
import PageHero from "./PageHero";
import CtaBand from "./CtaBand";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export type ServicePageData = {
  hero: { photo: string; alt: string; eyebrow: string; title: string; subtitle: string };
  intro: { heading: string; paragraphs: string[] };
  servicesHeading: string;
  servicesSubtitle: string;
  services: { title: string; description: string }[];
  why: { heading: string; lead: string; points: { title: string; text: string }[] };
  faqs: { q: string; a: string }[];
  cta: { title: string; subtitle: string; ctaText: string };
};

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

/**
 * ServicePage — shared layout for the four service detail pages:
 * full-bleed hero, intro, sub-service cards, why-it-matters,
 * FAQs, and a closing CTA band.
 */
export default function ServicePage({ data }: { data: ServicePageData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHero {...data.hero} />

      {/* Intro */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <SectionHeading eyebrow="What we do" title={data.intro.heading} />
            {data.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-slate-300">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Sub-services */}
      <section className="bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What's included"
              title={data.servicesHeading}
              subtitle={data.servicesSubtitle}
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {data.services.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-black/30">
                  <h3 className="text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Why it matters</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{data.why.heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">{data.why.lead}</p>
            </div>
          </Reveal>
          <div className="space-y-6">
            {data.why.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="flex gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-gradient-to-b from-brand-900 via-brand-950 to-brand-900 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          </Reveal>
          <div className="mt-12 space-y-4">
            {data.faqs.map((f, i) => (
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

      <CtaBand {...data.cta} ctaHref="/contact" />
    </>
  );
}
