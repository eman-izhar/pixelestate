import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const STEPS = [
  {
    num: "01",
    title: "Upload your media",
    description:
      "Drop raw photos, video, or sketches into your private portal — from any device, at any hour. Add your style notes once; we remember them for every order after.",
  },
  {
    num: "02",
    title: "We edit to spec",
    description:
      "Your dedicated editing team applies your preferences, refines every frame by hand, and runs a final quality check before anything leaves our desk.",
  },
  {
    num: "03",
    title: "Download & deliver",
    description:
      "Finished files land in your inbox and portal, named and organized the way you like. Need a tweak? Revisions come back fast and free.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From raw files to ready listings in three steps"
            subtitle="No onboarding maze, no software to install. If you can upload a photo, you can use Pixel Estate Media."
          />
        </Reveal>
        <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connector line */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.num} delay={i * 140}>
              <div className="relative text-center md:px-6">
                <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 text-lg font-extrabold text-white shadow-lg shadow-brand-600/25 transition-transform duration-300 hover:scale-110">
                  {s.num}
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-300">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-14 text-center">
            <a
              href="#contact"
              className="inline-block rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700 hover:shadow-xl"
            >
              Start Your First Order
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
