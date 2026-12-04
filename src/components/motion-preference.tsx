"use client";

import { useEffect } from "react";
import { useBuildStore } from "@/lib/store";

export function MotionPreference() {
  const reduceMotion = useBuildStore((state) => state.preferences.reduceMotion);
  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion ? "reduced" : "full";
  }, [reduceMotion]);
  return null;
}
