import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import Contact from "../../components/Contact";

export const metadata: Metadata = {
  title: "Contact Pixel Estate Media",
  description:
    "Get a fast, honest quote from Pixel Estate Media — photo editing, video editing, floor plans, and virtual staging. Free trial, reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        photo="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=2400&auto=format&fit=crop"
        alt="Modern family home exterior"
        eyebrow="Contact"
        title="Let's talk about your listings"
        subtitle="Tell us about your volume and style — we'll reply within one business day with a tailored quote and a free trial offer."
      />
      <Contact />
    </>
  );
}
