import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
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
      <Hero />
      <TrustStrip />
      <Services />
      <WhyChooseUs />
      <Samples />
      <Process />
      <StatsBand />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
