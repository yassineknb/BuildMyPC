import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIDES, GUIDE_BY_SLUG } from "@/lib/guides";
import { GuideArticle } from "@/components/guides/article";
export const dynamicParams = false;
export function generateStaticParams() { return GUIDES.map((guide) => ({ slug: guide.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const guide = GUIDE_BY_SLUG.get(slug); if (!guide) return { title: "Guide introuvable" }; return { title: guide.title, description: guide.excerpt }; }
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; if (!GUIDE_BY_SLUG.has(slug)) notFound(); return <GuideArticle slug={slug} />; }
