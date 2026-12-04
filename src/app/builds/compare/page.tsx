import type { Metadata } from "next";
import { BuildsCompareWorkspace } from "@/components/builds/compare-workspace";

export const metadata: Metadata = { title: "Comparaison de builds", description: "Comparez vos configurations PC sauvegardées : coût total, compatibilité, puissance estimée, scores et composants." };

export default function BuildsComparePage() {
  return <BuildsCompareWorkspace />;
}
