import Reveal from "./Reveal";

// PLACEHOLDER stats — replace each value/label with Eman's confirmed numbers.
const STATS = [
  { value: "24h", label: "Standard turnaround" }, // PLACEHOLDER
  { value: "98%", label: "Client satisfaction" }, // PLACEHOLDER
  { value: "500k+", label: "Images edited" }, // PLACEHOLDER
  { value: "40+", label: "Photography partners" }, // PLACEHOLDER
];

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-16 sm:py-20">
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand-400/15 blur-3xl" style={{ animationDelay: "-7s" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div>
                <p className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                  {s.value}
                </p>
                <p className="mt-2 text-sm font-medium text-slate-300">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
