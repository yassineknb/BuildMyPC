import { Suspense } from "react";
import type { Metadata } from "next";
import { BuilderWorkbench } from "@/components/builder/workbench";

export const metadata: Metadata = {
  title: "Configurateur PC · Maroc",alternates:{canonical:"/builder"},
  description: "Assemblez votre PC composant par composant avec vérification de compatibilité, estimation en MAD, contrôle du budget et comparaison neuf/occasion.",
};

function BuilderFallback() {
  return (
    <div className="container-page py-8">
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-4 h-9 w-2/3 max-w-xl" />
      <div className="skeleton mt-3 h-3 w-full max-w-2xl" />
      <div className="skeleton mt-6 h-16 w-full rounded-2xl" />
      <div className="mt-6 grid gap-5 lg:grid-cols-[210px_1fr] xl:grid-cols-[220px_1fr_330px]">
        <div className="skeleton h-64 w-full rounded-xl" />
        <div className="grid gap-2.5 md:grid-cols-2">{[0, 1, 2, 3].map((item) => <div key={item} className="skeleton h-52 w-full rounded-2xl" />)}</div>
        <div className="skeleton hidden h-96 w-full rounded-2xl xl:block" />
      </div>
    </div>
  );
}

export default function BuilderPage() {
  return (
    <Suspense fallback={<BuilderFallback />}>
      <BuilderWorkbench />
    </Suspense>
  );
}
