"use client";

import { useState } from "react";
import Reveal from "./Reveal";

// Real contact details (confirmed by Eman, Oct 2026).
export const CONTACT_EMAIL = "pixelestateoffical@gmail.com";
export const CONTACT_PHONE = "+1 (406) 316-0764";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<"" | "sent" | "mail">("");
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    setNotice("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.status === 501) {
        // Brevo key not configured yet — fall back to the visitor's mail app.
        const subject = encodeURIComponent(`New enquiry from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setNotice("mail");
        return;
      }
      if (!res.ok) throw new Error("send failed");
      setNotice("sent");
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-brand-400 focus:ring-4 focus:ring-brand-400/20";

  return (
    <section id="contact" className="scroll-mt-20 bg-brand-950">
      {/* Final CTA band */}
      <div className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 py-20 sm:py-24">
        <div aria-hidden="true" className="drift pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl" />
        <div aria-hidden="true" className="drift pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl" style={{ animationDelay: "-7s" }} />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-300">
              Ready when you are
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your next listing could look this good by tomorrow
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Send us a trial batch and see the Pixel Estate Media difference —
              free, no commitment, back in 24 hours.
            </p>
            <a
              href="#contact-form"
              className="mt-8 inline-block rounded-xl bg-brand-400 px-9 py-4 text-base font-bold text-ink shadow-lg shadow-brand-400/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-300 hover:shadow-xl"
            >
              Claim Your Free Trial
            </a>
          </Reveal>
        </div>
      </div>

      {/* Contact section */}
      <div id="contact-form" className="scroll-mt-24 bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Contact</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Let&apos;s talk about your listings
              </h2>
              <p className="mt-4 text-lg text-slate-300">
                Tell us about your volume and style — we&apos;ll reply within
                one business day with a tailored quote and a free trial offer.
              </p>
              <div className="mt-8 space-y-5">
                <a href={`mailto:${CONTACT_EMAIL}`} className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-300 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Email</span>
                    <span className="font-semibold text-white transition-colors group-hover:text-brand-300">{CONTACT_EMAIL}</span>
                  </span>
                </a>
                <a href={`tel:${CONTACT_PHONE}`} className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-300 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.13.96.36 1.9.7 2.8a2 2 0 01-.45 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0122 16.9z" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</span>
                    <span className="font-semibold text-white transition-colors group-hover:text-brand-300">{CONTACT_PHONE}</span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-sm sm:p-9"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-slate-200">Your name</label>
                  <input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Cooper" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-200">Email address</label>
                  <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@studio.com" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-slate-200">Tell us about your project</label>
                  <textarea id="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="We shoot ~40 listings a month and need photo editing + floor plans…" className={`${inputClass} resize-none`} />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-xl bg-brand-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send Message"}
                </button>
                {notice === "sent" && (
                  <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                    Thanks! Your message has been sent — we&apos;ll reply within one business day.
                  </p>
                )}
                {notice === "mail" && (
                  <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                    Opening your email app now — your message is prefilled and ready to send.
                  </p>
                )}
                {error && (
                  <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    Something went wrong — please email us directly at {CONTACT_EMAIL}.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
