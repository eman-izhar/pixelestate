import type { Metadata } from "next";
import ServicePage, { type ServicePageData } from "../../components/ServicePage";

export const metadata: Metadata = {
  title: "Floor Plans for Real Estate Listings | Pixel Estate Media",
  description:
    "Clean, accurate 2D and 3D floor plans for real estate listings — from sketches, scans, or measurements, styled in your brand.",
};

const DATA: ServicePageData = {
  hero: {
    photo: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2400&auto=format&fit=crop",
    alt: "Bright modern interior showing the layout of a home",
    eyebrow: "Floor Plans",
    title: "Plans that help buyers picture the whole home",
    subtitle:
      "Clean, accurate 2D and 3D floor plans from any input — sketches, scans, or measurements.",
  },
  intro: {
    heading: "A plan is worth a thousand photos",
    paragraphs: [
      "Photos show rooms. Plans show the home — how spaces connect, where the light falls, and how a buyer's life would actually fit inside. Listings with a floor plan get more serious enquiries and fewer wasted showings.",
      "We draw plans that are easy to read at a glance: clear labels, honest dimensions, and styling that matches your brand. From a quick phone scan to full site measurements, we handle the drawing so you can focus on selling.",
    ],
  },
  servicesHeading: "Plans for every listing, every format",
  servicesSubtitle: "From a phone scan, a hand sketch, or site measurements — clean, accurate plans that make every listing easier to understand.",
  services: [
    {
      title: "2D Floor Plans",
      description: "Crisp, dimensioned layouts in your brand style — the clarity buyers expect, ready for portals and brochures.",
    },
    {
      title: "3D Floor Plans",
      description: "Layouts with depth and furniture context, so buyers feel the flow of the home before they ever visit.",
    },
    {
      title: "Plans from Any Input",
      description: "Sketches, photos, LiDAR scans, or measurements — send what you have, we handle the drawing.",
    },
    {
      title: "Branded Styling",
      description: "Your colors, your fonts, your labels. Every plan leaves our studio looking like it came from yours.",
    },
  ],
  why: {
    heading: "Why plans win listings",
    lead: "A floor plan answers the question every buyer asks: how does this home actually live?",
    points: [
      {
        title: "Layout sells the lifestyle",
        text: "Buyers don't just want rooms — they want flow. A plan shows the kitchen-to-living connection, the bedroom separation, the storage that photos never capture.",
      },
      {
        title: "Fewer wasted showings",
        text: "When buyers already understand the layout, the people who book tours are the ones who already like the home.",
      },
      {
        title: "On-brand every time",
        text: "Plans drawn in your colors, fonts, and labels look like they came from your studio — because to your clients, they did.",
      },
    ],
  },
  faqs: [
    {
      q: "What files can I send you?",
      a: "Almost anything your camera produces — single exposures, HDR brackets (merged or unmerged), flash/ambient blends, phone scans, hand sketches, or site measurements. If it shows the property, we can work with it.",
    },
    {
      q: "How fast is the turnaround?",
      a: "Standard photo editing orders are delivered within 24 hours of upload. Video edits, floor plans, and virtual staging typically take 24–48 hours depending on complexity. Need it sooner? Rush delivery is available on request.",
    },
    {
      q: "How does pricing work?",
      a: "We keep it simple: a clear per-image or per-project rate with volume discounts as you scale. No subscriptions required, no hidden fees — you only pay for what you order.",
    },
  ],
  cta: {
    title: "Get your first plan drawn — free",
    subtitle:
      "Send us a sketch or scan and see how clean your listings can look. Trial plans, no commitment.",
    ctaText: "Claim Your Free Trial",
  },
};

export default function FloorPlansPage() {
  return <ServicePage data={DATA} />;
}
