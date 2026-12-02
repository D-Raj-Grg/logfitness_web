import type { CSSProperties, ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  /** Seconds before the fade starts. */
  delay?: number;
  /** Seconds the fade takes. */
  duration?: number;
  /**
   * Wait until the block scrolls into view (revealed by <RevealOnScroll />).
   * Without it the fade plays straight away on page load.
   */
  inView?: boolean;
  /** Element to render, e.g. "li" inside a list. */
  as?: "div" | "li";
}

/**
 * Fade-and-unblur entrance, done in CSS (see `[data-blur-fade]` in
 * globals.css) so it costs no JavaScript per block. Content is never hidden
 * without JS, and reduced-motion users get it static.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.4,
  inView = false,
  as: Tag = "div",
}: BlurFadeProps) {
  return (
    <Tag
      data-blur-fade={inView ? "view" : "load"}
      className={className}
      style={
        {
          "--bf-delay": `${0.04 + delay}s`,
          "--bf-duration": `${duration}s`,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}

