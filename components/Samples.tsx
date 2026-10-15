import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import BeforeAfter from "./BeforeAfter";

const SAMPLES = [
  { caption: "Exterior — flat midday light rebuilt into a warm, inviting afternoon." },
  { caption: "Interior — exposure balanced, colors corrected, room decluttered." },
  { caption: "Facade — sky replacement and landscape touch-up for instant curb appeal." },
];

export default function Samples() {
  return (
    <section id="samples" className="scroll-mt-20 bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Before & after"
            title="Drag the handle. See the difference."
            subtitle="Real transformations from our editing desk — dull, flat originals become bright, balanced images that win the click."
          />
        </Reveal>
        <div className="samples-scroll mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {SAMPLES.map((s, i) => (
            <Reveal key={i} delay={i * 120} className="w-[85%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
              <BeforeAfter caption={s.caption} id={`sample-${i}`} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <p className="mt-6 text-center text-sm text-slate-400">
            Illustrative samples rendered in-browser — replace with real client before/afters when available.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
