import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-9 w-9", className)} role="img" aria-label="BuildMyPC.ma">
      <defs>
        <linearGradient id="logo-gradient" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8" />
          <stop offset=".55" stopColor="#6366F1" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#logo-gradient)" opacity=".16" />
      <rect x="2.5" y="2.5" width="35" height="35" rx="10.5" stroke="url(#logo-gradient)" strokeOpacity=".45" fill="none" />
      <path d="M13 15.2 20 11l7 4.2v9.6L20 29l-7-4.2v-9.6Z" stroke="url(#logo-gradient)" strokeWidth="1.7" fill="none" strokeLinejoin="round" />
      <path d="M20 11v8.4m0 0 7 4.2M20 19.4 13 23.9" stroke="url(#logo-gradient)" strokeWidth="1.7" opacity=".75" />
      <circle cx="20" cy="20" r="2.1" fill="#22D3EE" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="BuildMyPC.ma — accueil">
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-4deg]" />
      {!compact && (
        <span className="flex items-baseline gap-0.5">
          <span className="text-[17px] font-[660] tracking-[-0.04em] text-foreground">BuildMyPC</span>
          <span className="text-[16px] font-[620] tracking-[-0.04em] text-[var(--secondary)]">.ma</span>
        </span>
      )}
    </Link>
  );
}
