import type { Metadata } from "next";
import { PricesWorkspace } from "@/components/prices/workspace";
export const metadata: Metadata = { title: "Historique des prix", description: "Explorez les séries de prix de démonstration du catalogue PC marocain. Aucun flux marchand en direct : courbes clairement identifiées comme estimations." };
export default function PricesPage() { return <PricesWorkspace />; }
