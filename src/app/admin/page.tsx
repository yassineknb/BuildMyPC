import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminWorkspace } from "@/components/admin/workspace";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Administration locale", description: "Console locale de démonstration : santé du catalogue, sources de données, ajustements de prix et contrôles opérationnels. Aucune authentification ni serveur.", robots: { index: false, follow: false } };
export default function AdminPage() {
  // No server authentication exists, so the console is local-development only.
  if (process.env.NODE_ENV === "production") notFound();
  return <AdminWorkspace />;
}
