import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// PLACEHOLDER testimonials — replace with real client quotes when available.
const TESTIMONIALS = [
  {
    quote:
      "Our listings finally look the way our shoots deserve. Turnaround is so reliable I've stopped checking — the files are just there, perfect, every morning.",
    name: "Daniel Reyes", // PLACEHOLDER
    role: "Owner, Reyes Property Photography", // PLACEHOLDER
  },
  {
    quote:
      "I sent them a style guide once and never had to repeat myself. Every batch comes back exactly in our look — it genuinely feels like my own editing team.",
    name: "Sarah Mitchell", // PLACEHOLDER
    role: "Principal Photographer, Harborline Studios", // PLACEHOLDER
  },
  {
    quote:
      "Virtual staging that doesn't look staged. Buyers ask about the furniture in the photos — and the homes are vacant. That says everything.",
    name: "James Carter", // PLACEHOLDER
    role: "Broker, Northgate Realty Group", // PLACEHOLDER
  },
];

export default function Testimonials() {
  return (
    <div id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Client words"
            title="Photographers who stopped worrying about editing"
            subtitle="Don't take our word for it — here's what the teams who trust us with their listings say."
            dark={false}
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-2xl border border-brand-950/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-600/40 hover:shadow-xl hover:shadow-brand-950/10">
                <div className="flex gap-1 text-brand-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-600">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-brand-950/10 pt-5">
                  <p className="font-bold text-brand-950">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
