"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { SERVICE_LINKS } from "./siteLinks";

const ANCHOR_LINKS = [
  { label: "Why Us", href: "/#why-us" },
  { label: "Samples", href: "/#samples" },
  { label: "Process", href: "/#process" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="top"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-brand-950/95 shadow-lg shadow-black/30 backdrop-blur" : "bg-brand-950/70 backdrop-blur"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="hidden items-center gap-7 lg:flex">
          <a href="/" className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-300">
            Home
          </a>
          {/* Services dropdown — CSS group-hover (+ focus-within for keyboard) */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="flex items-center gap-1 text-sm font-medium text-slate-300 transition-colors hover:text-brand-300"
            >
              Services
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-brand-950 shadow-xl shadow-black/40">
                {SERVICE_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="block px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-brand-300"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          {ANCHOR_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-300"
            >
              {l.label}
            </a>
          ))}
          <a href="/about" className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-300">
            About
          </a>
          <a href="/pricing" className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-300">
            Pricing
          </a>
          <a href="/contact" className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-300">
            Contact
          </a>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/contact"
            className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:bg-white/10"
          >
            Free Trial
          </a>
          <a
            href="/contact"
            className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-700"
          >
            Get Started
          </a>
        </div>
        <button
          className="rounded-lg p-2 text-slate-200 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-brand-950 px-4 pb-5 pt-2 lg:hidden">
          <a
            href="/"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
          >
            Home
          </a>
          <p className="px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Services</p>
          {SERVICE_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 pl-6 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
            >
              {l.label}
            </a>
          ))}
          {ANCHOR_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/about"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
          >
            About
          </a>
          <a
            href="/pricing"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
          >
            Pricing
          </a>
          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
          >
            Contact
          </a>
          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg border border-white/30 px-3 py-2.5 text-center text-sm font-semibold text-white"
          >
            Free Trial
          </a>
          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-brand-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
