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
 * Prompt trigger: content reveals as soon as it enters the lower
 * viewport. (An earlier late trigger — top third of the viewport only —
 * made items display far too late, sometimes not at all while scrolling
 * past; the blend sections now keep text readable during the colour
 * melt, so there is no reason to hold content back.)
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
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" }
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
