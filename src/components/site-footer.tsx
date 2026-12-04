import Link from "next/link";
import { Database, ShieldCheck } from "lucide-react";
import { Logo } from "./logo";

const columns = [
  {
    title: "Construire",
    links: [
      { href: "/builder", label: "Configurateur" },
      { href: "/smart-build", label: "Smart Build" },
      { href: "/catalog", label: "Catalogue" },
      { href: "/used", label: "Marché de l'occasion" },
    ],
  },
  {
    title: "Décider",
    links: [
      { href: "/estimator", label: "Estimer mon PC" },
      { href: "/upgrade", label: "Conseil d'upgrade" },
      { href: "/compare", label: "Comparateur" },
      { href: "/prices", label: "Historique des prix" },
    ],
  },
  {
    title: "Apprendre",
    links: [
      { href: "/guides", label: "Guides d'achat" },
      { href: "/methodology", label: "Méthodologie des prix" },
      { href: "/settings", label: "Préférences" },
      { href: "/dashboard", label: "Mon espace" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="no-print mt-20 border-t border-line">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-muted">
              Le configurateur PC pensé pour le marché marocain. Des prix en MAD, des choix expliqués, et une transparence assumée sur ce qui est vérifié — et ce qui ne l'est pas encore.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="badge badge-warning">Estimations de démonstration</span>
              <span className="badge badge-muted">Sans compte</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="eyebrow mb-3">{column.title}</h2>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}><Link href={link.href} className="inline-flex min-h-6 items-center text-[12.5px] text-muted transition-colors hover:text-foreground">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-4 border-t border-line pt-6 md:grid-cols-2">
          <div className="flex items-start gap-2.5 text-[11px] leading-relaxed text-subtle">
            <Database className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <p>BuildMyPC.ma n'affiche ni vendeurs, ni stocks, ni remises en direct. Les prix sont des <strong className="font-semibold text-muted">estimations de référence</strong> construites à partir de fourchettes de marché, pas des offres commerciales. Les flux enseignes ne sont pas encore connectés.</p>
          </div>
          <div className="flex items-start gap-2.5 text-[11px] leading-relaxed text-subtle">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <p>Les conseils de compatibilité incluent un contrôle des connecteurs d'alimentation et des dégagements physiques. Une estimation ne remplace pas la vérification du BIOS, des dimensions exactes et de la garantie du vendeur.</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-line pt-5 text-[10.5px] text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} BuildMyPC.ma — projet indépendant, non affilié aux marques citées.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1"><Link href="/methodology" className="inline-flex min-h-6 items-center hover:text-foreground">Méthodologie</Link><Link href="/settings" className="inline-flex min-h-6 items-center hover:text-foreground">Confidentialité</Link><Link href="/admin" className="inline-flex min-h-6 items-center hover:text-foreground">Administration</Link></div>
        </div>
      </div>
    </footer>
  );
}