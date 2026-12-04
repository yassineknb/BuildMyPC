import Link from "next/link";
import { ArrowRight, Compass, Cpu, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] items-center py-16">
      <div className="mx-auto w-full max-w-2xl text-center">
        <p className="eyebrow mb-3">Erreur 404</p>
        <h1 className="text-[clamp(30px,5vw,56px)] font-[650] leading-[1.02] tracking-[-.055em]">Cette page n'existe pas.</h1>
        <p className="mx-auto mt-4 max-w-[54ch] text-[12.5px] leading-relaxed text-muted">Le lien est peut-être ancien, incomplet ou mal orthographié. Retrouvez le catalogue, le configurateur ou les guides depuis les raccourcis ci-dessous.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2"><Link href="/catalog" className="btn btn-secondary btn-sm"><Search className="h-3.5 w-3.5" />Catalogue<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><Link href="/builder" className="btn btn-primary btn-sm"><Cpu className="h-3.5 w-3.5" />Configurateur<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><Link href="/guides" className="btn btn-ghost btn-sm"><Compass className="h-3.5 w-3.5" />Guides</Link></div>
        <p className="mt-8 text-[9px] leading-relaxed text-subtle">BuildMyPC.ma · estimations de démonstration en MAD · aucune source marchande connectée</p>
      </div>
    </div>
  );
}
