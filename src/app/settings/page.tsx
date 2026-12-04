import type { Metadata } from "next";
import { SettingsWorkspace } from "@/components/settings/workspace";
export const metadata: Metadata = { title: "Préférences", description: "Apparence, langue, ville, valeurs par défaut et données locales de BuildMyPC.ma. Aucun compte, aucune synchronisation serveur." };
export default function SettingsPage() { return <SettingsWorkspace />; }
