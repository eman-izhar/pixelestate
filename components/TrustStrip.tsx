import Reveal from "./Reveal";

// PLACEHOLDER client names — replace with real photography partners.
const CLIENTS = [
  "Summit Property Group",
  "Harborline Realty",
  "Northgate Homes",
  "Casa Vista Media",
  "Bluepeak Listings",
  "Everline Estates",
];

export default function TrustStrip() {
  return (
    <section className="border-y border-white/10 bg-brand-900 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
            Trusted by photography teams worldwide
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {CLIENTS.map((name) => (
              <span
                key={name}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-white/10 hover:shadow-md hover:shadow-black/30"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
