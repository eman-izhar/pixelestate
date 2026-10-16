/**
 * Floating WhatsApp button — bottom-right on every page.
 * Opens a chat with Pixel Estate Media's WhatsApp Business number
 * (+1 406 316-0764) with a prefilled message.
 */
export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/14063160764?text=Hi%20Pixel%20Estate%20Media!%20I%27d%20like%20to%20get%20a%20quote."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Pixel Estate Media on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-110"
    >
      {/* Ping ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 motion-safe:animate-ping"
      />
      {/* Hover label */}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-brand-950 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      {/* WhatsApp-style glyph: white bubble + green handset */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="relative h-7 w-7"
      >
        <circle cx="12" cy="12" r="8.8" fill="#fff" />
        <path d="M7.2 18.8 L4.2 21.5 L10 19.8 Z" fill="#fff" />
        <path
          fill="#25D366"
          transform="translate(5.2 5.2) scale(0.55)"
          d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
        />
      </svg>
    </a>
  );
}
