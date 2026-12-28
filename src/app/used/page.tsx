import type { Metadata } from "next";
import { UsedWorkspace } from "@/components/used/workspace";
export const metadata: Metadata = { title: "Marché de l'occasion", description: "Estimez la valeur des composants PC d'occasion au Maroc : offres disponibles, économies face au neuf et conseils pour vérifier le matériel." };
export default function UsedPage() { return <UsedWorkspace />; }
