type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** false = light section (pale blue bg): dark navy title, slate subtitle. Default dark. */
  dark?: boolean;
  /** true = inside a BlendSection: colours follow the scroll melt via CSS vars. */
  blend?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle, dark = true, blend = false }: Props) {
  const light = dark === false;
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        className={`text-xs font-bold uppercase tracking-[0.2em] ${blend ? "" : light ? "text-brand-700" : "text-brand-400"}`}
        style={blend ? { color: "var(--ink-accent)" } : undefined}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${blend ? "" : light ? "text-brand-950" : "text-white"}`}
        style={blend ? { color: "var(--ink)" } : undefined}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg ${blend ? "" : light ? "text-slate-600" : "text-slate-300"}`}
          style={blend ? { color: "var(--ink-soft)" } : undefined}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
