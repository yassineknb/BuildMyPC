import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/catalog/explorer";

export const metadata: Metadata = {
  title: "Composants PC au Maroc · Prix en MAD",
  alternates:{canonical:"/catalog"},
  description: "Comparez les prix au Maroc pour les processeurs, cartes graphiques, cartes mères, mémoire, stockage, alimentations, boîtiers et périphériques.",
};

function CatalogFallback() {
  return (
    <div className="container-page py-8">
      <div className="skeleton h-3 w-28" />
      <div className="skeleton mt-4 h-10 w-2/3 max-w-xl" />
      <div className="skeleton mt-3 h-3 w-full max-w-2xl" />
      <div className="skeleton mt-6 h-12 w-full rounded-xl" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[240px_1fr]">
        <div className="skeleton h-80 rounded-xl" />
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">{[0, 1, 2, 3, 4, 5].map((item) => <div key={item} className="skeleton h-60 rounded-2xl" />)}</div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <CatalogExplorer />
    </Suspense>
  );
}
