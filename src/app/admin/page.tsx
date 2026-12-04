import type { Metadata } from "next";
import { AdminWorkspace } from "@/components/admin/workspace";
export const metadata: Metadata = { title: "Administration locale", description: "Console locale de démonstration : santé du catalogue, sources de données, ajustements de prix et contrôles opérationnels. Aucune authentification ni serveur.", robots: { index: false, follow: false } };
export default function AdminPage() { return <AdminWorkspace />; }
