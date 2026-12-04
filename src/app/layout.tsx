import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileNav } from "@/components/mobile-nav";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "BuildMyPC.ma — Configurez votre PC au Maroc", template: "%s · BuildMyPC.ma" },
  description: "Configurateur PC et intelligence de prix pour le Maroc. Composez un build cohérent, comparez le neuf et l'occasion, et gardez le contrôle du budget en MAD.",
  applicationName: "BuildMyPC.ma",
  keywords: ["PC Maroc", "configurateur PC", "prix composants Maroc", "build PC", "PC gaming Casablanca", "MAD"],
  openGraph: { title: "BuildMyPC.ma — Le configurateur PC marocain", description: "Un build cohérent, des prix en MAD, et des choix expliqués. Neuf, occasion ou hybride.", type: "website", locale: "fr_MA" },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#090D14" }, { media: "(prefers-color-scheme: light)", color: "#F4F6FB" }],
};

const bootScript = [
  "(function(){try{",
  "var t=localStorage.getItem('buildmypc.theme')||'dark';",
  "var d=t==='system'?(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):t;",
  "document.documentElement.dataset.theme=d;document.documentElement.style.colorScheme=d;",
  "var l=localStorage.getItem('buildmypc.locale')||'fr';",
  "document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';",
  "}catch(e){}})();",
].join("");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning className={GeistSans.variable + " " + GeistMono.variable}>
      <head><script dangerouslySetInnerHTML={{ __html: bootScript }} /></head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-white">Aller au contenu principal</a>
        <Providers>
          <SiteHeader />
          <main id="main-content" className="min-h-[70vh] pb-20 md:pb-0">{children}</main>
          <SiteFooter />
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
