"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive-enhancement reveal. Content is always visible: nothing is gated
 * behind opacity or a class, so a failed/missing IntersectionObserver, a slow
 * hydration or disabled JavaScript can never hide a section. The observer only
 * plays a short entrance animation once a section first scrolls into view.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    if (typeof IntersectionObserver === "undefined" || typeof Element.prototype.animate !== "function") return;

    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const rect = entry.target.getBoundingClientRect();
          // Seamless when already on screen; a gentle rise for what comes after.
          const offset = rect.top < window.innerHeight * 0.85 ? 0 : 16;
          const animation = entry.target.animate(
            [
              { opacity: 0.55, transform: `translate3d(0, ${offset}px, 0)` },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 620, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          );
          animations.set(entry.target, animation);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
    );

    nodes.forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      observer.observe(node);
    });

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
  }, [pathname]);

  return null;
}