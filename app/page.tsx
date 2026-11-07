import ScrollBackground from "../components/ScrollBackground";
import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Samples from "../components/Samples";
import Process from "../components/Process";
import StatsBand from "../components/StatsBand";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <ScrollBackground />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Samples />
      <Process />
      <section id="stats-testimonials" className="scroll-mt-20">
        <StatsBand />
        <Testimonials />
      </section>
      <FAQ />
      <Contact />
    </>
  );
}
