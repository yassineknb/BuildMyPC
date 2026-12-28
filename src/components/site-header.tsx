"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, Command, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useBuildStore } from "@/lib/store";
import { useDialogFocus } from "@/lib/use-dialog-focus";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { CommandPalette } from "./command-palette";

const primaryLinks = [
  {href:"/",key:"nav.home"}, {href:"/smart-build",key:"nav.smart"},
  {href:"/catalog",key:"nav.catalog"}, {href:"/upgrade",key:"nav.upgrade"},
];
const secondaryLinks = [
  {href:"/builder",key:"nav.builder"},{href:"/showroom",key:"nav.showroom"},
  {href:"/used",key:"nav.used"},{href:"/guides",key:"nav.guides"},
  {href:"/saved",key:"nav.saved"}, {href:"/settings",key:"nav.settings"},
  { href: "/estimator", key: "nav.estimator" },

  { href: "/prices", key: "nav.prices" },
  { href: "/compare", key: "nav.compare" },
  { href: "/dashboard", key: "nav.dashboard" },
  { href: "/admin", key: "nav.admin" },
].filter((link) => link.href !== "/admin" || process.env.NODE_ENV !== "production");

export function SiteHeader() {
  const { t, locale, setLocale } = useI18n();
  const { resolved, setTheme } = useTheme();
  const themeAction = resolved === "light" ? {en:"Switch to dark theme",fr:"Activer le thème sombre",ar:"تفعيل المظهر الداكن"}[locale] : {en:"Switch to light theme",fr:"Activer le thème clair",ar:"تفعيل المظهر الفاتح"}[locale];
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const savedCount = useBuildStore((state) => state.savedBuilds.length);

  useEffect(() => setMounted(true), []);
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const menuRef = useDialogFocus(menuOpen, () => setMenuOpen(false));

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>

      <header className="topbar no-print sticky top-0 z-50 border-b border-line bg-[color-mix(in_srgb,var(--background)_82%,transparent)] backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-7">
            <Logo />
            <nav aria-label={t("nav.tools")} className="hidden items-center gap-0.5 lg:flex">
              {primaryLinks.map((link) => (
                <Link key={link.href} href={link.href} aria-current={active(link.href)?"page":undefined} className={cn("rounded-lg px-3 py-2 text-[12.5px] font-medium transition-colors", active(link.href) ? "bg-[var(--primary-soft)] text-[var(--primary-text)]" : "text-muted hover:text-foreground")}>
                  {link.href==="/smart-build"?{en:"By budget",fr:"Budget",ar:"حسب الميزانية"}[locale]:link.href==="/catalog"?{en:"Parts & prices",fr:"Pièces et prix",ar:"القطع والأسعار"}[locale]:t(link.key)}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setSearchOpen(true)} className="btn btn-secondary btn-sm !rounded-lg text-muted" aria-label={t("common.search")}>
              <Search className="h-3.5 w-3.5" aria-hidden="true" />

              <span className="hidden items-center gap-0.5 xl:flex">{t("common.search")}</span>
            </button>
            <Link href="/saved" className="btn btn-ghost btn-icon relative" aria-label={t("nav.saved")}>
              <Bookmark className="h-4 w-4" />
              {mounted && savedCount > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--primary)] px-1 text-[9px] font-bold text-white">{savedCount}</span>}
            </Link>
            <div className="segmented hidden md:inline-flex" role="group" aria-label={t("nav.language")}>
              {(["fr", "ar", "en"] as const).map((code) => (
                <button key={code} type="button" onClick={() => setLocale(code)} data-active={locale === code} className="segmented-item !min-h-7 !px-2.5 !text-[10.5px] uppercase" aria-pressed={locale === code}>
                  {code}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setTheme(resolved === "dark" ? "light" : "dark")} className="btn btn-ghost btn-icon theme-switch" aria-label={themeAction} title={themeAction}>
              {resolved === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link href="/builder" className="glass-action nav-build">{{fr:"Créer mon PC",en:"Build a PC",ar:"ابدأ التجميع"}[locale]}<ArrowRight size={18}/></Link><button type="button" onClick={() => setMenuOpen(true)} className="btn btn-ghost btn-icon all-menu" aria-label={t("nav.openMenu")} aria-expanded={menuOpen}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={t("nav.openMenu")}>
          <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div ref={menuRef} tabIndex={-1} className="absolute inset-y-0 end-0 flex w-[min(340px,88vw)] flex-col overflow-y-auto border-s border-line bg-[var(--surface)] p-5 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button type="button" data-autofocus className="btn btn-ghost btn-icon" onClick={() => setMenuOpen(false)} aria-label={t("nav.closeMenu")}><X className="h-5 w-5" /></button>
            </div>
            <button type="button" className="btn btn-secondary mb-3" onClick={()=>{setMenuOpen(false);setSearchOpen(true)}}><Search size={16}/>{t("common.search")}</button><nav className="space-y-1" aria-label={t("nav.openMenu")}>
              {[...primaryLinks, ...secondaryLinks].map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={cn("flex items-center justify-between rounded-xl px-3 py-3 text-[14px] font-medium", active(link.href) ? "bg-[var(--primary-soft)] text-[var(--primary-text)]" : "text-muted hover:bg-[var(--elevated)] hover:text-foreground")}>
                  {link.href==="/smart-build"?{en:"By budget",fr:"Budget",ar:"حسب الميزانية"}[locale]:link.href==="/catalog"?{en:"Parts & prices",fr:"Pièces et prix",ar:"القطع والأسعار"}[locale]:t(link.key)}
                  <span aria-hidden="true" className="text-subtle">→</span>
                </Link>
              ))}
            </nav>
            <div className="mt-6 border-t border-line pt-5">
              <button className="btn btn-secondary mb-4" onClick={()=>setTheme(resolved==="dark"?"light":"dark")}>{resolved==="dark"?<Sun size={16}/>:<Moon size={16}/>}{themeAction}</button><p className="eyebrow mb-3">{t("nav.language")}</p>
              <div className="flex gap-2">
                {(["fr", "ar", "en"] as const).map((code) => (
                  <button key={code} type="button" onClick={() => setLocale(code)} className={cn("chip flex-1 justify-center uppercase", locale === code && "chip-active")} aria-pressed={locale === code}>{code}</button>
                ))}
              </div>
            </div>
            <Link href="/builder" onClick={() => setMenuOpen(false)} className="btn btn-primary mt-6 w-full">{t("nav.buildCta")}</Link>
            <p className="mt-auto pt-6 text-[10.5px] leading-relaxed text-subtle">{t("common.estimatedNote")}</p>
          </div>
        </div>
      )}

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
