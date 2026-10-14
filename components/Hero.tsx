"use client";

const BG_PHOTO =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2400&auto=format&fit=crop";

/**
 * Hero — full-bleed real-estate photo with the text layered on top.
 * Dark navy gradient overlay keeps the copy readable over the image.
 */
export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-brand-950 pb-24 pt-32 sm:pb-32 sm:pt-40">
      {/* full-bleed real-estate photo */}
      <img
        src={BG_PHOTO}
        alt="Luxury home exterior at dusk, professionally edited"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* dark overlay so the text stays readable over the photo */}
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
          The professional real estate photo and video editing company
        </p>
        <h1
          className="hero-in mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.12s" }}
        >
          Listing-ready media that makes buyers{" "}
          <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
            stop scrolling
          </span>
        </h1>
        <p
          className="hero-in mt-5 text-2xl font-semibold text-brand-300"
          style={{ animationDelay: "0.24s" }}
        >
          Where Quality Meets Creativity.
        </p>
        <p
          className="hero-in mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-200"
          style={{ animationDelay: "0.32s" }}
        >
          Pixel Estate Media turns raw property photos, videos, and floor
          plans into polished, market-ready assets. Expert human editors, a
          quality promise on every order, and turnaround fast enough to keep
          your listings moving.
        </p>
        <div className="hero-in mt-9 flex flex-wrap justify-center gap-4" style={{ animationDelay: "0.42s" }}>
          <a
            href="#contact"
            className="rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
          >
            Get Started
          </a>
          <a
            href="#samples"
            className="rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:bg-white/20"
          >
            View Samples
          </a>
        </div>
        <dl className="hero-in mx-auto mt-12 grid max-w-md grid-cols-3 gap-6" style={{ animationDelay: "0.52s" }}>
          {[
            ["24h", "Standard turnaround"],
            ["Free", "Revision rounds*"],
            ["100%", "Quality-checked"],
          ].map(([v, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="text-2xl font-extrabold text-white">{v}</dd>
              <dd className="mt-1 text-xs text-slate-300">{l}</dd>
            </div>
          ))}
        </dl>
        <p className="hero-in mt-3 text-xs text-slate-400" style={{ animationDelay: "0.56s" }}>
          *PLACEHOLDER stats — replace with Eman&apos;s confirmed SLA figures.
        </p>
      </div>
    </section>
  );
}

/**
 * Stylized room drawn in pure SVG (vibrant "edited" / dull "before" variants).
 * Kept for the BeforeAfter sliders in the Samples section.
 */
export function RoomIllustration({ variant }: { variant: "before" | "edited" }) {
  const edited = variant === "edited";
  const sky = edited ? "#7DD3FC" : "#B9C4D4";
  const wall = edited ? "#FFF7E8" : "#D9D4C7";
  const floor = edited ? "#C9A06B" : "#8F8578";
  const sun = edited ? "#FDE047" : "#C7CDD8";
  const grass = edited ? "#86EFAC" : "#9AA392";
  return (
    <svg
      viewBox="0 0 600 400"
      className="block h-auto w-full"
      role="img"
      aria-label={edited ? "Edited property photo illustration" : "Unedited property photo illustration"}
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky} />
          <stop offset="100%" stopColor={edited ? "#E0F2FE" : "#D3DAE3"} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="400" fill={`url(#sky-${variant})`} />
      <circle cx="480" cy="80" r="36" fill={sun} opacity={edited ? 1 : 0.6} />
      {edited && (
        <>
          <circle cx="140" cy="70" r="14" fill="#FFFFFF" opacity="0.9" />
          <circle cx="170" cy="62" r="18" fill="#FFFFFF" opacity="0.9" />
          <circle cx="200" cy="70" r="13" fill="#FFFFFF" opacity="0.9" />
        </>
      )}
      <rect x="0" y="300" width="600" height="100" fill={grass} />
      {/* house */}
      <rect x="170" y="170" width="260" height="140" fill={edited ? "#FDF6E9" : "#CFC9BC"} />
      <polygon points="150,175 300,90 450,175" fill={edited ? "#B45309" : "#8A8274"} />
      <rect x="285" y="250" width="34" height="60" fill={edited ? "#92400E" : "#6E6759"} />
      <rect x="200" y="210" width="52" height="44" fill={edited ? "#BAE6FD" : "#AEB6C2"} stroke={edited ? "#081830" : "#5C564A"} strokeWidth="4" />
      <rect x="350" y="210" width="52" height="44" fill={edited ? "#BAE6FD" : "#AEB6C2"} stroke={edited ? "#081830" : "#5C564A"} strokeWidth="4" />
      {/* lawn path */}
      <polygon points="300,310 330,310 360,400 270,400" fill={edited ? "#E7E5E4" : "#7E776B"} />
      {/* trees */}
      <rect x="90" y="240" width="18" height="70" fill={edited ? "#92400E" : "#6E6759"} />
      <circle cx="99" cy="215" r="42" fill={edited ? "#4ADE80" : "#8B9386"} />
      <rect x="495" y="250" width="16" height="60" fill={edited ? "#92400E" : "#6E6759"} />
      <circle cx="503" cy="228" r="34" fill={edited ? "#4ADE80" : "#8B9386"} />
      {!edited && <rect x="0" y="0" width="600" height="400" fill="#475569" opacity="0.25" />}
    </svg>
  );
}
