import type { Metadata } from "next";
import { UsedWorkspace } from "@/components/used/workspace";
export const metadata: Metadata = { title: "Marché de l'occasion", description: "Estimez la valeur des composants PC d'occasion au Maroc : fourchettes de démonstration, économies face au neuf et checklist d'achat. Aucun vendeur réel." };
export default function UsedPage() { return <UsedWorkspace />; }
