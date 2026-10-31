"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const FAQS = [
  {
    q: "How fast is the turnaround?",
    a: "Standard photo editing orders are delivered within 24 hours of upload. Video edits, floor plans, and virtual staging typically take 24–48 hours depending on complexity. Need it sooner? Rush delivery is available on request.",
  },
  {
    q: "What if I need revisions?",
    a: "Every order includes free revision rounds. Just tell us what to adjust — brightness, sky choice, staging style — and the corrected files come back fast, usually within hours.",
  },
  {
    q: "How do I send files and receive the finished work?",
    a: "Upload raw files through your private client portal from any device, or link your existing delivery platform. Finished images return in your preferred format and resolution, organized and named the way you like.",
  },
  {
    q: "How does pricing work?",
    a: "We keep it simple: a clear per-image or per-project rate with volume discounts as you scale. No subscriptions required, no hidden fees — you only pay for what you order.",
  },
  {
    q: "Can you white-label your work for my photography brand?",
    a: "Yes — plenty of photographers resell our editing under their own brand. Files arrive clean and unbranded, and your end clients never need to know we exist.",
  },
  {
    q: "What files can I send you?",
    a: "Almost anything your camera produces — single exposures, HDR brackets (merged or unmerged), flash/ambient blends, phone scans, hand sketches, or site measurements. If it shows the property, we can work with it.",
  },
  {
    q: "Is my data and my clients' data secure?",
    a: "Yes. Your files live in a private client portal, are handled only by the editors assigned to your account, and are never shared or reused. What you upload stays yours.",
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        open ? "border-brand-600/40 shadow-lg shadow-black/30" : "border-brand-950/10 shadow-sm hover:border-brand-950/20 hover:shadow-md"
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-bold text-brand-950">{q}</span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
            open ? "rotate-45 bg-brand-600 text-white" : "bg-brand-950/5 text-brand-700"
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
          <p className="px-6 pb-6 text-sm leading-relaxed text-slate-600">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-28" style={{ backgroundImage: "linear-gradient(to bottom, #040D1C 0%, #E3F2FA 180px, #E3F2FA calc(100% - 180px), #040D1C 100%)" }}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            subtitle="Everything photographers usually ask before their first order."
            dark={false}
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
  );
}
