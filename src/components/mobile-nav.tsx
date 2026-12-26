"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Boxes, Cpu, LayoutDashboard, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", key: "nav.home", icon: LayoutDashboard },
  { href: "/builder", key: "nav.builder", icon: Cpu },
  { href: "/smart-build", key: "nav.smart", icon: Sparkles },
  { href: "/catalog", key: "nav.catalog", icon: Boxes },
  { href: "/saved", key: "nav.saved", icon: Bookmark },
];

export function MobileNav() {
  const { t,locale } = useI18n();
  const pathname = usePathname();
  if (pathname === "/builder" || pathname.startsWith("/builds/shared")) return null;
  return (
    <nav className="no-print safe-area fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[color-mix(in_srgb,var(--background)_92%,transparent)] px-2 pt-1.5 backdrop-blur-xl md:hidden" aria-label={t("nav.openMenu")}>
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link href={item.href} className={cn("flex min-h-12 flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium", isActive ? "text-[var(--primary-text)]" : "text-subtle")} aria-current={isActive ? "page" : undefined}>
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                {{en:["Home","Build","Budget","Parts","Saved"],fr:["Accueil","Créer","Budget","Pièces","Favoris"],ar:["الرئيسية","تجميع","الميزانية","القطع","المحفوظة"]}[locale][items.indexOf(item)]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
