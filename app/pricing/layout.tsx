import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Pixel Estate Media",
  description:
    "Simple, transparent pricing for real estate photo editing, floor plans, video editing, and virtual staging. No subscriptions — pay per order.",
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
