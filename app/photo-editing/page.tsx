import type { Metadata } from "next";
import ServicePage, { type ServicePageData } from "../../components/ServicePage";

export const metadata: Metadata = {
  title: "Real Estate Photo Editing | Pixel Estate Media",
  description:
    "Expert real estate photo editing — HDR enhancement, virtual twilight, sky replacement, and decluttering. Listing-ready photos back in 24 hours.",
};

const DATA: ServicePageData = {
  hero: {
    photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop",
    alt: "Modern home exterior in daylight, professionally edited",
    eyebrow: "Photo Editing",
    title: "Photos that sell the home before the showing",
    subtitle:
      "Expert retouching for real-estate photographers — balanced, bright, and true to life, delivered in 24 hours.",
  },
  intro: {
    heading: "The edit buyers notice — without noticing the edit",
    paragraphs: [
      "Most buyers decide whether to tap a listing in the first few seconds, and the photos make that decision. A great edit doesn't shout — it quietly removes every distraction between the buyer and the home.",
      "Our editors treat every frame like a showpiece: true-to-life color, honest brightness, clean lines, and skies that look like the best day of the year. The home still looks like the home — just at its absolute best.",
    ],
  },
  servicesHeading: "Everything your photos need, one order",
  servicesSubtitle: "Send us straight-out-of-camera shots — single exposures, brackets, or flash blends. We return images ready for every portal and screen.",
  services: [
    {
      title: "Photo Enhancement",
      description: "HDR blending, exposure balancing, and color correction that keeps whites white and rooms bright without looking over-processed.",
    },
    {
      title: "Virtual Twilight",
      description: "The warm glow of dusk without the dusk shoot. We convert daylight exteriors into rich, inviting twilight scenes.",
    },
    {
      title: "Sky Replacement",
      description: "Grey skies swapped for clean blue ones, lawns freshened — exteriors that look like the best day of the year.",
    },
    {
      title: "Declutter & Object Removal",
      description: "Bins, cords, reflections, blemishes — visual distractions removed so buyers see the space, not the stuff.",
    },
  ],
  why: {
    heading: "Why great editing matters",
    lead: "Photography gets buyers to the listing. Editing gets them to the showing.",
    points: [
      {
        title: "First impressions are digital",
        text: "Buyers see your photos long before they see the property. Polished images earn the click, the saved listing, and the tour request.",
      },
      {
        title: "Consistency builds trust",
        text: "Every image in a set edited to the same standard makes the whole listing feel cared for — and makes your brand look the same way.",
      },
      {
        title: "Every portal, every screen",
        text: "From portal thumbnails to full-screen brochures, your images hold up sharp, balanced, and true to the home.",
      },
    ],
  },
  faqs: [
    {
      q: "How fast is the turnaround?",
      a: "Standard photo editing orders are delivered within 24 hours of upload. Video edits, floor plans, and virtual staging typically take 24–48 hours depending on complexity. Need it sooner? Rush delivery is available on request.",
    },
    {
      q: "What if I need revisions?",
      a: "Every order includes free revision rounds. Just tell us what to adjust — brightness, sky choice, staging style — and the corrected files come back fast, usually within hours.",
    },
    {
      q: "Can you white-label your work for my photography brand?",
      a: "Absolutely. Many of our clients resell our editing under their own brand. Files arrive clean and unbranded, and your end clients never need to know we exist.",
    },
  ],
  cta: {
    title: "Try us on your next listing — free",
    subtitle:
      "Send a trial batch and see the Pixel Estate Media difference. No commitment, back in 24 hours.",
    ctaText: "Claim Your Free Trial",
  },
};

export default function PhotoEditingPage() {
  return <ServicePage data={DATA} />;
}
