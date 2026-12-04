import { Suspense } from "react";
import type { Metadata } from "next";
import { SmartGenerator } from "@/components/smart/generator";

export const metadata: Metadata = {
  title: "Build intelligent",
  description: "Générez trois configurations PC cohérentes à partir de votre budget, votre usage et votre mode d'achat, avec vérification de compatibilité et prix estimatifs en MAD.",
};

function SmartFallback() {
  return (
    <div className="container-page py-8">
      <div className="skeleton h-3 w-28" />
      <div className="skeleton mt-4 h-10 w-3/4 max-w-2xl" />
      <div className="skeleton mt-3 h-3 w-full max-w-3xl" />
      <div className="mt-6 grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="skeleton h-[540px] rounded-2xl" />
        <div className="space-y-3"><div className="skeleton h-24 rounded-2xl" /><div className="skeleton h-72 rounded-2xl" /></div>
      </div>
    </div>
  );
}

export default function SmartBuildPage() {
  return <Suspense fallback={<SmartFallback />}><SmartGenerator /></Suspense>;
}
