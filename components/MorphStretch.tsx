/**
 * Colour-change stretch: an empty band between two homepage sections
 * where the page background slowly morphs from one section's colour to
 * the next, with NO text inside it. The morph is driven by
 * ScrollBackground (it reads these data attributes); the band itself is
 * transparent, so the fixed background layer shows through it.
 *
 * This is what makes the alternating dark/light scheme actually hold:
 * sections keep their own solid backgrounds (text is always on solid
 * colour), and the colour change only ever happens in empty space.
 * 60vh tall, so scrolling through one takes a good while — the slow
 * colour change the design asks for.
 */
export default function MorphStretch({
  from,
  to,
}: {
  from: "dark" | "white";
  to: "dark" | "white";
}) {
  const rgb = { dark: "4,13,28", white: "255,255,255" };
  return (
    <div
      aria-hidden="true"
      data-morph-from={rgb[from]}
      data-morph-to={rgb[to]}
      className="h-[60vh]"
    />
  );
}
