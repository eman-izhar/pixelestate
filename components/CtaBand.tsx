import Reveal from "./Reveal";

/**
 * CtaBand — shared closing call-to-action band for sub-pages.
 */
export default function CtaBand({
  title,
  subtitle,
  ctaText = "Get Started",
  ctaHref = "/contact",
}: {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-brand-950 to-brand-900 py-20 sm:py-24">
      <div aria-hidden="true" className="drift pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl" />
      <div aria-hidden="true" className="drift pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl" style={{ animationDelay: "-7s" }} />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">{subtitle}</p>
          <a
            href={ctaHref}
            className="mt-8 inline-block rounded-xl bg-brand-400 px-9 py-4 text-base font-bold text-ink shadow-lg shadow-brand-400/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-300 hover:shadow-xl"
          >
            {ctaText}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
