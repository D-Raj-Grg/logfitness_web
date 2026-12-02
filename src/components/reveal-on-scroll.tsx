"use client";

import { useEffect } from "react";

/**
 * One shared IntersectionObserver that reveals every `[data-blur-fade="view"]`
 * block as it scrolls in (CSS does the animation). Watches for blocks added
 * later, e.g. by client components.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.shown = "";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -50px 0px" }
    );

    const watch = (root: ParentNode) =>
      root
        .querySelectorAll<HTMLElement>('[data-blur-fade="view"]:not([data-shown])')
        .forEach((el) => io.observe(el));

    watch(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches('[data-blur-fade="view"]')) io.observe(n);
            watch(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
