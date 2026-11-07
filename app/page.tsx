import ScrollBackground from "../components/ScrollBackground";
import MorphStretch from "../components/MorphStretch";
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
      <MorphStretch from="dark" to="white" />
      <Services />
      <MorphStretch from="white" to="dark" />
      <WhyChooseUs />
      <MorphStretch from="dark" to="white" />
      <Samples />
      <MorphStretch from="white" to="dark" />
      <Process />
      <MorphStretch from="dark" to="white" />
      <section id="stats-testimonials" className="scroll-mt-20 bg-white">
        <StatsBand />
        <Testimonials />
      </section>
      <MorphStretch from="white" to="dark" />
      <FAQ />
      <Contact />
    </>
  );
}
