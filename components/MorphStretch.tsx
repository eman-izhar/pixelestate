/**
 * Colour-change stretch: an empty band between two homepage sections
 * that carries the colour change itself, as a smooth vertical gradient
 * — one section's colour at its top melting through steel blue into the
 * next section's colour at its bottom. No text inside it, so the change
 * only ever happens in empty space, and because the gradient is in the
 * band (not driven by scroll), there is no flat grey and no sharp edge
 * where it meets a section: top and bottom colours match the sections
 * exactly. Scrolling through one, the colour under your eyes changes
 * slowly — the slow change the design asks for.
 *
 * This replaced the scroll-driven background layer (v32–v38), whose
 * uniform mid-morph grey band with hard edges looked cheap in still
 * frames and needed a scroll listener re-rendering on every frame.
 * Sections keep their own solid backgrounds either way, so text is
 * always on solid colour. 45vh tall: long enough to feel gradual,
 * short enough not to feel empty.
 */
const GRADIENTS = {
  // Dark navy (brand-950) up through steel blue to white.
  darkToWhite:
    "linear-gradient(to bottom, #040D1C 0%, #0A1F38 20%, #1D405E 40%, #527A97 58%, #A9C6D9 78%, #FFFFFF 100%)",
  // The same journey in reverse.
  whiteToDark:
    "linear-gradient(to bottom, #FFFFFF 0%, #A9C6D9 22%, #527A97 42%, #1D405E 60%, #0A1F38 80%, #040D1C 100%)",
};

export default function MorphStretch({
  from,
  to,
}: {
  from: "dark" | "white";
  to: "dark" | "white";
}) {
  const background =
    from === "dark" ? GRADIENTS.darkToWhite : GRADIENTS.whiteToDark;
  return <div aria-hidden="true" className="h-[45vh]" style={{ background }} />;
}
