type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Kept for compatibility; the whole site is dark now. */
  dark?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-slate-300">{subtitle}</p>
      )}
    </div>
  );
}
