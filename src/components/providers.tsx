"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { MotionPreference } from "@/components/motion-preference";
import { ScrollReveal } from "@/components/scroll-reveal";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <MotionPreference />
      <ScrollReveal />
      <LocaleProvider>{children}</LocaleProvider>
    </ThemeProvider>
  );
}
