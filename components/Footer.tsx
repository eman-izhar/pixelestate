import Logo from "./Logo";
import { CONTACT_EMAIL, CONTACT_PHONE } from "./Contact";
import { SERVICE_LINKS } from "./siteLinks";

const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Samples", href: "/#samples" },
  { label: "Process", href: "/#process" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-brand-900 via-brand-950 to-[#02070F] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 text-sm font-medium text-brand-300">Where Quality Meets Creativity.</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
              The professional real estate photo and video editing company —
              polished media for photography teams, delivered on time.
            </p>
          </div>
          <nav aria-label="Services">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Services</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm transition-colors hover:text-brand-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-1">
              {EXPLORE.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} className="text-sm transition-colors hover:text-brand-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Get in touch</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-brand-300">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_PHONE}`} className="transition-colors hover:text-brand-300">
                  {CONTACT_PHONE}
                </a>
              </li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block rounded-xl bg-brand-400 px-6 py-2.5 text-sm font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-300"
            >
              Get Started
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Pixel Estate Media. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">Where Quality Meets Creativity.</p>
        </div>
      </div>
    </footer>
  );
}
