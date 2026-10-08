import Image from "next/image";

/**
 * Brand logo. Real artwork lives at /public/logo.png (white background).
 * On dark surfaces we render it inside a white rounded pill so it stays legible.
 */
export default function Logo({ dark = false }: { dark?: boolean }) {
  const img = (
    <Image
      src="/logo.png"
      alt="Pixel Estate Media — Where Quality Meets Creativity"
      width={864}
      height={341}
      className="h-10 w-auto sm:h-11"
      priority
    />
  );

  return (
    <a href="#top" aria-label="Pixel Estate Media — home" className="shrink-0">
      {dark ? (
        <span className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-md">
          {img}
        </span>
      ) : (
        img
      )}
    </a>
  );
}
