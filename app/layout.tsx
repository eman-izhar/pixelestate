import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PixelCursor from "../components/PixelCursor";
import WhatsAppButton from "../components/WhatsAppButton";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pixel Estate Media — Real Estate Photo & Video Editing",
  description:
    "Pixel Estate Media delivers expert photo editing, video editing, floor plans, and virtual staging for real estate photography teams — on time, every time.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${manrope.variable} bg-brand-950 font-sans text-slate-200 antialiased`}>
        <PixelCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
