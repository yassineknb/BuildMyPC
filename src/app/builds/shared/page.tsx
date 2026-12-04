import { Suspense } from "react";
import type { Metadata } from "next";
import { SharedBuildWorkspace } from "@/components/shared/workspace";

export const metadata: Metadata = { title: "Build partagé", description: "Consultez un build PC partagé via un lien local : composants, compatibilité, coût estimatif de démonstration. Aucun vendeur ni prix vérifié.", robots: { index: false, follow: false } };

export default function SharedBuildPage() {
  return <Suspense fallback={<div className="container-page py-8"><div className="skeleton h-10 w-1/2" /><div className="skeleton mt-4 h-72 w-full rounded-2xl" /></div>}><SharedBuildWorkspace /></Suspense>;
}
