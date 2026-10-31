"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger delay in ms (for card grids). */
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "figure";
};

/**
 * Scroll-triggered fade/slide-up reveal. Uses a single IntersectionObserver,
 * fires once per element, respects prefers-reduced-motion via CSS.
 *
 * Late trigger on purpose: the observer root is only the TOP THIRD of the
 * viewport (bottom margin -65%), so text reveals only once it has scrolled
 * well into view — after the page's scroll-driven background has finished
 * morphing into that section's colour. The old trigger (40px above the
 * viewport bottom) revealed text the moment it entered the screen, while
 * the background was still mid-morph, so white text blended into the
 * lightening background and dark text into the darkening one.
 */
export default function Reveal({ children, delay = 0, className = "", as = "div" }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -65% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
