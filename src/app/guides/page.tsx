import type { Metadata } from "next";
import { GuidesIndex } from "@/components/guides/index-view";
export const metadata: Metadata = { title: "Guides d'achat", description: "Guides pratiques pour choisir un PC au Maroc : budget, compatibilité, occasion, périphériques et bonnes pratiques d'achat. Prix estimatifs de démonstration." };
export default function GuidesPage() { return <GuidesIndex />; }
