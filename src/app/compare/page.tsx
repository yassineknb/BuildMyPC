import { Suspense } from "react";
import type { Metadata } from "next";
import { CompareWorkspace } from "@/components/compare/workspace";

export const metadata: Metadata = { title: "Comparateur de composants", description: "Comparez jusqu'à quatre composants PC : prix neuf et occasion estimés, caractéristiques et compatibilité avec votre build." };

export default function ComparePage() {
  return <Suspense fallback={<div className="container-page py-8"><div className="skeleton h-10 w-1/2" /><div className="skeleton mt-4 h-72 w-full rounded-2xl" /></div>}><CompareWorkspace /></Suspense>;
}
