/**
 * PageHero — shared full-bleed photo hero for sub-pages.
 * Same look as the homepage hero: real-estate photo, dark navy
 * gradient overlay, centered text layered on top.
 */
export default function PageHero({
  photo,
  alt,
  eyebrow,
  title,
  subtitle,
}: {
  photo: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative flex min-h-[68vh] items-center overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 pb-20 pt-32 sm:pb-24 sm:pt-40">
      <img
        src={photo}
        alt={alt}
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-950/85 via-brand-950/60 to-brand-950"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-950/70 via-brand-950/20 to-brand-950/40"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="hero-in inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="hero-in mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="hero-in mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
