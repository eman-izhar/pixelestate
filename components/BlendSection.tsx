"use client";

import type { ReactNode } from "react";

/**
 * A light section that blends into its dark neighbours at both edges.
 *
 * The background is a spatial gradient: navy at the very top (matching
 * the dark section above), melting through steel blue to white over
 * 26vh, solid white through the body, then melting back to navy at
 * the bottom edge. Scrolling through the melt, the colour on screen
 * changes gradually — no separate band, no sharp line, and no flat
 * grey stage: the body is always white, so dark text is always crisp
 * and content can display the moment it enters.
 *
 * (A scroll-driven centre melt was tried first; mid-melt it left the
 * section body as a flat grey slab with washed-out headings. The
 * spatial melt has neither problem and needs no scroll listener.)
 *
 * Text colours are exposed as CSS variables so children can use
 * var(--ink) etc. consistently with the blend theme.
 */
const NAVY = "#040D1C"; // brand-950
const WHITE = "#FFFFFF";

export default function BlendSection({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={className}
      style={
        {
          background: `linear-gradient(to bottom, ${NAVY} 0, #0A1F38 6vh, #2C4E6B 12vh, #7FA0B8 18vh, #DCEBF4 23vh, ${WHITE} 26vh, ${WHITE} calc(100% - 26vh), #DCEBF4 calc(100% - 23vh), #7FA0B8 calc(100% - 18vh), #2C4E6B calc(100% - 12vh), #0A1F38 calc(100% - 6vh), ${NAVY} 100%)`,
          "--ink": "#040D1C",
          "--ink-soft": "#475569",
          "--ink-accent": "#1B5A8A",
          "--line": "rgba(4, 13, 28, 0.15)",
          "--chip": "#FFFFFF",
        } as React.CSSProperties
      }
    >
      {children}
    </section>
  );
}
