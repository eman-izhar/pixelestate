import type { Metadata } from "next";
import ServicePage, { type ServicePageData } from "../../components/ServicePage";

export const metadata: Metadata = {
  title: "Real Estate Video Editing | Pixel Estate Media",
  description:
    "Property walkthroughs, social reels, and cinematic video edits for real estate — paced, graded, and captioned for every platform.",
};

const DATA: ServicePageData = {
  hero: {
    photo: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2400&auto=format&fit=crop",
    alt: "Luxury living room interior, the kind of space our video edits showcase",
    eyebrow: "Video Editing",
    title: "Property films buyers actually finish watching",
    subtitle:
      "Walkthroughs, reels, and cinematic edits — paced, graded, and captioned for every platform.",
  },
  intro: {
    heading: "Video is how listings get remembered",
    paragraphs: [
      "A photo earns a click. A film earns a feeling — the walk from the front door to the kitchen, the light across the living room, the reason this home feels like the one. That's what sells.",
      "We cut your footage like cinema: pacing that holds attention, color that flatters the property, music that fits the price point, and captions that work even with the sound off. You shoot the home — we make people feel it.",
    ],
  },
  servicesHeading: "Every format, cut for its platform",
  servicesSubtitle: "Your footage, edited with pacing, color, music, and captions built for each platform — from YouTube to Instagram.",
  services: [
    {
      title: "Walkthrough Edits",
      description: "Smooth, well-paced property tours with professional color grading and clean transitions.",
    },
    {
      title: "Social Media Reels",
      description: "Vertical cuts with hooks, captions, and trending-style pacing — made to stop thumbs, not just inform.",
    },
    {
      title: "Cinematic Color & Sound",
      description: "Graded footage, licensed music, and mixed audio that make mid-range shoots feel premium.",
    },
    {
      title: "Branded Intros & Captions",
      description: "Your logo, your agent details, burned-in captions — every video unmistakably yours.",
    },
  ],
  why: {
    heading: "Why video wins the scroll",
    lead: "Buyers spend longer on listings with video — and remember them better afterward.",
    points: [
      {
        title: "Motion holds attention",
        text: "A moving image stops the scroll in a way a static photo can't. Pacing and music keep buyers watching to the final room.",
      },
      {
        title: "One shoot, every platform",
        text: "The same footage becomes a full walkthrough for YouTube, a vertical reel for Instagram, and a short teaser for your stories.",
      },
      {
        title: "Sound and color that feel premium",
        text: "Clean audio and cinematic grading make even a mid-range shoot look like a high-end production.",
      },
    ],
  },
  faqs: [
    {
      q: "How fast is the turnaround?",
      a: "Standard photo editing orders are delivered within 24 hours of upload. Video edits, floor plans, and virtual staging typically take 24–48 hours depending on complexity. Need it sooner? Rush delivery is available on request.",
    },
    {
      q: "How do I send files and receive the finished work?",
      a: "Upload raw files through your private client portal from any device, or link your existing delivery platform. Finished images return in your preferred format and resolution, organized and named the way you like.",
    },
    {
      q: "What if I need revisions?",
      a: "Every order includes free revision rounds. Just tell us what to adjust — brightness, sky choice, staging style — and the corrected files come back fast, usually within hours.",
    },
  ],
  cta: {
    title: "See your footage, finished — free",
    subtitle:
      "Send us a walkthrough clip and we'll cut a trial edit. No commitment, back fast.",
    ctaText: "Claim Your Free Trial",
  },
};

export default function VideoEditingPage() {
  return <ServicePage data={DATA} />;
}
