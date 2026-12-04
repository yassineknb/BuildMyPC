import type { Metadata } from "next";
import { DashboardWorkspace } from "@/components/dashboard/workspace";
export const metadata: Metadata = { title: "Mon espace", description: "Votre atelier PC local : builds, valeur estimée, compatibilité, outils d'estimation et guides. Aucun compte, stockage local uniquement." };
export default function DashboardPage() { return <DashboardWorkspace />; }
