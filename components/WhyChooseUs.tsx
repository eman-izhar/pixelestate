import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const REASONS = [
  {
    title: "Turnaround you can schedule around",
    description:
      "Standard orders come back within 24 hours, and rush orders even faster. We publish our delivery windows and hit them — your listing calendar never waits on us.",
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
      "Smart tools speed up the routine work, but a trained editor reviews and refines every image. You get machine consistency with a human sense of what sells a room.",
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
      "Upload from your phone, your desktop, or straight from your delivery platform. Simple order portal, clear specs per job, and organized downloads — no retraining your team.",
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
      "Every account gets a dedicated point of contact who learns your style guide and preferences. Questions get answers from people who know your jobs — not a ticket queue.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        <circle cx="10" cy="7" r="4" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="scroll-mt-20 bg-gradient-to-b from-brand-900 via-brand-800/40 to-brand-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Pixel Estate Media"
            title="An editing partner built for busy photo teams"
            subtitle="Volume without the quality drop. Deadlines without the drama. Here's how we make outsourcing feel like an in-house team."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 110}>
              <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-400/40 hover:shadow-xl hover:shadow-black/40">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-white/10 text-brand-300 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-brand-400 group-hover:text-white group-hover:shadow-md group-hover:shadow-brand-600/25">
                  {r.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{r.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
