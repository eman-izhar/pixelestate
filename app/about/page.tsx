import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import SectionHeading from "../../components/SectionHeading";
import Reveal from "../../components/Reveal";
import WhyChooseUs from "../../components/WhyChooseUs";
import StatsBand from "../../components/StatsBand";

export const metadata: Metadata = {
  title: "About Pixel Estate Media",
  description:
    "Pixel Estate Media — where quality meets creativity. Meet the editing team behind listing-ready photos, videos, floor plans, and virtual staging.",
};

const VALUES = [
  {
    title: "Quality first, every order",
    text: "Every image passes a human quality check before it leaves our studio. If it isn't good enough for our own portfolio, it doesn't ship.",
  },
  {
    title: "On time, every time",
    text: "Your listing calendar runs on our delivery. We publish our turnaround windows and hit them — rush included.",
  },
  {
    title: "Human craft, smart tools",
    text: "Tools speed up the routine work, but trained editors make every call that matters: light, color, and what sells a room.",
  },
  {
    title: "Your brand, always",
    text: "Files arrive clean and unbranded. Your clients see your work, your style, your name — never ours.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2400&auto=format&fit=crop"
        alt="Modern villa with pool at twilight"
        eyebrow="About Us"
        title="Where Quality Meets Creativity."
        subtitle="We're the editing team behind listing-ready photos, videos, floor plans, and staging for real-estate photography teams worldwide."
      />

      {/* Story */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Our story"
              title="Built by people who love the craft of listing media"
            />
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Pixel Estate Media started with a simple observation: the homes
              photographers shoot deserve editing with the same care that went
              into building them. Too many listings were held back by rushed,
              inconsistent retouching — so we built a studio where every frame
              gets a human editor&apos;s full attention.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Today we partner with photography teams and agents who trust us
              with their deadlines and their reputations. Our promise is in
              our tagline: quality you can schedule around, creativity that
              makes a listing feel like somewhere you want to live.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand />
      <WhyChooseUs />

      {/* Values */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What we stand for"
              title="Four things you'll notice in every order"
              subtitle="These aren't slogans on a wall — they're the checks every job passes before delivery."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-black/30">
                  <h3 className="text-lg font-bold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Work with a team that treats your listings like their own"
        subtitle="Send a trial batch and see the Pixel Estate Media difference — free, no commitment, back in 24 hours."
        ctaText="Claim Your Free Trial"
      />
    </>
  );
}
