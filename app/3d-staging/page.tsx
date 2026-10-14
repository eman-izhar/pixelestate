import type { Metadata } from "next";
import ServicePage, { type ServicePageData } from "../../components/ServicePage";

export const metadata: Metadata = {
  title: "Virtual Staging & 3D Tours | Pixel Estate Media",
  description:
    "Photorealistic virtual staging, virtual renovation, and 360° tours — help buyers picture themselves at home in any empty listing.",
};

const DATA: ServicePageData = {
  hero: {
    photo: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2400&auto=format&fit=crop",
    alt: "Staged modern interior with designer furniture",
    eyebrow: "3D & Staging",
    title: "Empty rooms, fully imagined",
    subtitle:
      "Photorealistic virtual staging, renovations, and 360° tours that help buyers see themselves at home.",
  },
  intro: {
    heading: "Help buyers see past the empty",
    paragraphs: [
      "Empty rooms are hard to love. Buyers walk through a vacant home and see echo, not potential — and listings linger. Staging changes that, but physical staging costs thousands and takes weeks.",
      "Our designers furnish vacant spaces digitally with photorealistic, on-trend interiors matched to the listing's price point and audience. No moving trucks, no rental furniture — just rooms that finally look like home.",
    ],
  },
  servicesHeading: "From empty to irresistible",
  servicesSubtitle: "Help buyers picture themselves at home. Our designers furnish vacant spaces with photorealistic, on-trend interiors — no moving trucks required.",
  services: [
    {
      title: "Virtual Staging",
      description: "Realistic furniture and décor placed into empty rooms, styled to match the listing's price point and audience.",
    },
    {
      title: "Virtual Renovation",
      description: "Show a dated kitchen or bath with fresh finishes — help buyers see potential instead of projects.",
    },
    {
      title: "360° Virtual Tours",
      description: "Immersive tours buyers can walk through from their couch, keeping your listings open around the clock.",
    },
    {
      title: "Exterior Enhancements",
      description: "Twilight conversions, lawn repair, and façade polish that give curb appeal a second chance.",
    },
  ],
  why: {
    heading: "Why staged homes sell faster",
    lead: "Buyers buy the life they imagine in a home — staging gives them the picture.",
    points: [
      {
        title: "Vacant homes sell slower",
        text: "Empty rooms feel smaller, colder, and harder to judge. Staged photos give buyers scale, warmth, and a reason to book a tour.",
      },
      {
        title: "Renovation without the risk",
        text: "Show a dated kitchen with fresh finishes instead of asking buyers to imagine it. Potential sells; projects scare people off.",
      },
      {
        title: "Tours that never close",
        text: "A 360° tour keeps your listing open at midnight, across time zones, for every buyer who can't visit in person.",
      },
    ],
  },
  faqs: [
    {
      q: "What if I need revisions?",
      a: "Every order includes free revision rounds. Just tell us what to adjust — brightness, sky choice, staging style — and the corrected files come back fast, usually within hours.",
    },
    {
      q: "Can you white-label your work for my photography brand?",
      a: "Absolutely. Many of our clients resell our editing under their own brand. Files arrive clean and unbranded, and your end clients never need to know we exist.",
    },
    {
      q: "Is my data and my clients' data secure?",
      a: "Yes. Your files live in a private client portal, are handled only by the editors assigned to your account, and are never shared or reused. What you upload stays yours.",
    },
  ],
  cta: {
    title: "Stage your first room — free",
    subtitle:
      "Send an empty-room photo and we'll stage it. See the difference before you spend a cent.",
    ctaText: "Claim Your Free Trial",
  },
};

export default function StagingPage() {
  return <ServicePage data={DATA} />;
}
