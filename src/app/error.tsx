"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, RotateCcw } from "lucide-react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page flex min-h-[60vh] items-center py-16">
      <div className="mx-auto w-full max-w-2xl text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--error)]/30 bg-[var(--error)]/10 text-[var(--error)]"><AlertTriangle className="h-5 w-5" /></span>
        <h1 className="mt-4 text-[clamp(28px,4.6vw,48px)] font-[650] leading-[1.03] tracking-[-.055em]">Une erreur est survenue.</h1>
        <p className="mx-auto mt-4 max-w-[54ch] text-[12.5px] leading-relaxed text-muted">Votre travail local n'a pas été effacé. Réessayez ; si le problème persiste, rechargez la page ou repartez du configurateur. Aucune donnée n'est envoyée à un serveur.</p>
        {error.digest && <p className="mt-3 text-[9px] text-subtle">Référence : {error.digest}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-2"><button type="button" onClick={reset} className="btn btn-primary btn-sm"><RotateCcw className="h-3.5 w-3.5" />Réessayer</button><Link href="/builder" className="btn btn-secondary btn-sm">Configurateur<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><Link href="/" className="btn btn-ghost btn-sm">Accueil</Link></div>
        <p className="mt-8 text-[9px] leading-relaxed text-subtle">Prix et estimations de démonstration · BuildMyPC.ma</p>
      </div>
    </div>
  );
}
