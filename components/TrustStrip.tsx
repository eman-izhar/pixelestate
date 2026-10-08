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
    <section className="border-y border-brand-100 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
            Trusted by photography teams worldwide
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {CLIENTS.map((name) => (
              <span
                key={name}
                className="rounded-full border border-brand-100 bg-brand-50/60 px-5 py-2.5 text-sm font-semibold text-brand-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50 hover:shadow-md hover:shadow-brand-100"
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
