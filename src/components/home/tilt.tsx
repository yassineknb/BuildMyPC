"use client";

import { useCallback, useState } from "react";

/**
 * Pointer-driven 3D tilt for cards. Purely decorative: the element stays fully
 * visible and clickable, and the effect is skipped for reduced motion, touch
 * pointers and coarse matchMedia support.
 */
export function useTilt(maxDeg = 7) {
  const [angles, setAngles] = useState({ rx: 0, ry: 0 });

  const onMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.motion === "reduced") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setAngles({ rx: Number((-py * maxDeg).toFixed(2)), ry: Number((px * maxDeg * 1.3).toFixed(2)) });
  }, [maxDeg]);

  const onLeave = useCallback(() => setAngles({ rx: 0, ry: 0 }), []);

  const style = angles.rx || angles.ry
    ? ({ "--rx": angles.rx + "deg", "--ry": angles.ry + "deg" } as React.CSSProperties)
    : undefined;

  return { onMove, onLeave, style };
}