"use client";
import {useI18n} from "@/lib/i18n";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-9 w-9", className)} role="img" aria-label="BuildMyPC.ma">
      <path fill="#ff27b3" d="M2 31 15 6h8L10 31zm11 0L26 6h8L21 31zm11 0 9-17 5 17z"/></svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  const {t}=useI18n();
  return (
    <Link dir="ltr" href="/" className="wordmark group inline-flex items-center gap-1" aria-label={"BuildMyPC.ma · "+t("nav.home")}>
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-4deg]" />
      {!compact && (
        <span className="flex items-baseline gap-0.5">
          <span className="text-[17px] font-[800] tracking-[-0.04em] text-foreground">BuildMyPC</span>
          <span className="text-[16px] font-[620] tracking-[-0.04em] text-[var(--secondary)]">.ma</span>
        </span>
      )}
    </Link>
  );
}
