/**
 * Text wordmark — "Pixel" in white, "Estate" in sky blue.
 * Sized for the navbar (text-xl); scales down slightly on small screens.
 */
export default function Logo() {
  return (
    <a
      href="#top"
      aria-label="Pixel Estate Media — home"
      className="shrink-0 text-xl font-extrabold tracking-tight sm:text-2xl"
    >
      <span className="text-white">Pixel</span>{" "}
      <span className="text-brand-400">Estate</span>
    </a>
  );
}
