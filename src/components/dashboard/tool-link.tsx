"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DashboardTool({ href, icon, title, body }: { href: string; icon: React.ReactNode; title: string; body: string }) {
  return <Link href={href} className="flex items-start gap-2.5 rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-2 transition-colors hover:border-[var(--border-strong)]"><span className="mt-0.5 text-[var(--primary-text)]">{icon}</span><span className="min-w-0"><span className="block text-[10px] font-medium">{title}</span><span className="mt-0.5 block text-[8.5px] leading-relaxed text-subtle">{body}</span></span><ArrowRight className="ms-auto mt-1 h-3 w-3 shrink-0 text-subtle rtl:rotate-180" /></Link>;
}
