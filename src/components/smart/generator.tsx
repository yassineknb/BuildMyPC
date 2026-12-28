"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {record} from "@/lib/commerce";
import Link from "next/link";
import {owner,wa} from "@/lib/commerce";
import { Wallet } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { generateSmartBuilds, findBudgetOption, screenFor } from "@/lib/smart-build";
import type { SmartBuildInput, SmartConfig } from "@/lib/smart-build";
import { useBuildStore } from "@/lib/store";
import { isSavedBuild } from "@/lib/build-view";
import { uid } from "@/lib/utils";
import { USE_CASE_IDS } from "@/lib/types";
import type { Build, UseCaseId } from "@/lib/types";
import { SmartResultCard } from "./result-card";
import { SmartForm } from "./form";

// Re-run selection only after an explicit request. A price poll can update
// the displayed amounts without swapping parts under the user's pointer.
function suggest(input: SmartBuildInput) {
  const result = generateSmartBuilds(input);
  if(result.configs.length)record("results","buildmypc",String(input.budget));
  const retry = result.configs.length ? null : findBudgetOption(input);
  return { ...result, retry };
}

const DEFAULT_INPUT: SmartBuildInput = { budget: 8000, useCase: "gaming-1080p", mode: "new", cpuBrand: "any", gpuBrand: "any", resolution: "1080p", includePeripherals: false };

export function SmartGenerator() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const router = useRouter();
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const [input, setInput] = useState<SmartBuildInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<ReturnType<typeof suggest> | null>(null);
  const [pending, setPending] = useState(false);
  const initial = useRef(false);
  const results=useRef<HTMLElement>(null);
  const reveal=useRef(false);
  useEffect(()=>{
    if(!result||pending||!reveal.current)return;
    reveal.current=false;
    if(window.matchMedia("(max-width:1023px)").matches){
      results.current?.focus({preventScroll:true});
      results.current?.scrollIntoView({block:"start"});
    }
  },[pending,result]);
  const overridesRef = useRef(overrides);

  useEffect(() => {
    overridesRef.current = overrides;
  }, [overrides]);

  useEffect(() => {
    if (initial.current || !hasHydrated) return;
    initial.current = true;record("guide");
    const parsedBudget = Number(params.get("budget"));
    const rawUseCase = params.get("useCase");
    const rawMode = params.get("mode");
    const next: SmartBuildInput = {
      ...DEFAULT_INPUT,
      includePeripherals: params.get("peripherals") === "1",
      budget: Number.isFinite(parsedBudget) && parsedBudget >= 2000 ? Math.min(parsedBudget, 100000) : DEFAULT_INPUT.budget,
      useCase: rawUseCase && USE_CASE_IDS.includes(rawUseCase as UseCaseId) ? (rawUseCase as UseCaseId) : DEFAULT_INPUT.useCase,
      mode: rawMode === "used" || rawMode === "hybrid" ? "hybrid" : "new",
    };
    next.resolution = screenFor(next.useCase);
    setInput(next);
    if (!params.has("edit") && (params.get("budget") || params.get("useCase"))) {
      reveal.current=true;setPending(true);
      const timer = window.setTimeout(() => { setResult(suggest({ ...next, overrides: overridesRef.current })); setPending(false); }, 30);
      return () => {window.clearTimeout(timer);initial.current=false};
    }
  }, [params, hasHydrated]);

  const generate = () => {
    reveal.current=true;setPending(true);
    window.setTimeout(() => { setResult(suggest({ ...input, overrides })); setPending(false); }, 30);
  };

  const retry = result?.retry;
  const towerOnly=()=>{const revised={...input,includePeripherals:false};setInput(revised);reveal.current=true;setResult(suggest({...revised,overrides}))};

  const handleLoad = (config: SmartConfig) => {
    const now = new Date().toISOString();
    const build: Build = { id: uid("smart"), name: t("smart.strategy." + config.strategy) + " · " + t("useCase." + input.useCase), components: config.components, mode: input.mode, createdAt: now, updatedAt: now, public: false, budget: input.budget, useCase: input.useCase };
    const {current,savedBuilds} = useBuildStore.getState();
    const saved = isSavedBuild(current,savedBuilds);
    if (!saved && Object.values(current.components).some(Boolean) && !window.confirm(t("builder.resetConfirm"))) return;
    record("configure");loadBuild(build);
    router.push("/builder");
  };

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2">{t("smart.eyebrow")}</p><h1 className="text-[clamp(28px,4vw,45px)] font-[650] tracking-[-.05em]">{t("smart.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("smart.subtitle")}</p></div>
      <div className="grid items-start gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        <fieldset className="min-w-0" disabled={pending}><SmartForm value={input} onChange={v=>{setInput(v);setResult(null)}} onGenerate={generate} pending={pending} /></fieldset>
        <section className="smart-results min-w-0" ref={results} tabIndex={-1} aria-label={t("smart.results")} aria-live="polite" aria-busy={pending}>
          {pending ? <div className="space-y-3"><div className="skeleton h-24 rounded-2xl" /><div className="skeleton h-72 rounded-2xl" /><div className="skeleton h-72 rounded-2xl" /></div> : !result ? (
            <div className="first-guide">
              <img src="/images/gaming2.webp" alt="" />
              <div><h2>{t("smart.tryTitle")}</h2><p>{t("smart.tryBody")}</p></div>
            </div>
          ) : result.configs.length === 0 ? (
            <div className="card !p-5"><div className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--warning-soft)] text-[var(--warning)]"><Wallet className="h-4 w-4" /></span><div><h2 className="text-[15px] font-[640]">{t("smart.insufficient")}</h2>{retry ? <>
              <p className="mt-2 text-sm text-muted">{{
                en:"We found a complete option with any brand. Your budget changes only if you choose it.",
                fr:"Une option existe sans contrainte de marque. Votre budget change uniquement si vous la choisissez.",
                ar:"وجدنا خياراً كاملاً دون تحديد الماركة. لن تتغير الميزانية إلا إذا اخترته."
              }[locale]}</p>
              {retry.budget>input.budget&&<p className="mt-3 font-semibold">+{formatMad(retry.budget-input.budget,locale)} {{en:"above your budget",fr:"au-delà du budget",ar:"فوق ميزانيتك"}[locale]}</p>}
              <button className="btn btn-secondary mt-3 flex-wrap" onClick={()=>{
                const next = {...retry,overrides:undefined};
                reveal.current=true;setInput(next);setResult(suggest({...next,overrides}));
              }}>{{en:"Try",fr:"Essayer",ar:"جرب"}[locale]} · {formatMad(retry.budget,locale)} · {retry.mode==="hybrid"?{en:"New & used",fr:"Neuf et occasion",ar:"جديد ومستعمل"}[locale]:t("mode.new")}</button>
            </> : <p className="mt-2">{{en:"We can’t match all required parts at the moment. Check used parts or ask for an alternative within your budget.",fr:"Certaines pièces manquent. Consultez l’occasion ou demandez une alternative dans votre budget.",ar:"لا تتوفر كل القطع المطلوبة حالياً. تصفح المستعمل أو اطلب بديلاً في حدود الميزانية."}[locale]}</p>}
              {input.includePeripherals&&<button className="btn btn-secondary mt-3" onClick={towerOnly}>{{en:"Try without monitor, keyboard and mouse",fr:"Essayer la tour seule",ar:"جرّب الحاسوب وحده"}[locale]}</button>}
              <div className="mt-4 flex flex-wrap gap-2"><Link href="/used" className="btn btn-secondary">{t("nav.used")}</Link>
              <a className="btn btn-primary" target="_blank" rel="noopener noreferrer" onClick={()=>record("assistance")} href={wa(owner.phone,[{en:"Can you suggest a PC within this budget?",fr:"Une configuration dans ce budget ?",ar:"هل تقترحون تجميعة بهذه الميزانية؟"}[locale],formatMad(input.budget,locale),t("useCase."+input.useCase),input.includePeripherals?t("smart.peripherals"):""].filter(Boolean).join(" · "))}>WhatsApp ↗</a></div></div></div></div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-[18px] font-[640] tracking-[-.03em]">{t("smart.results")}</h2><p className="mt-0.5 text-sm text-subtle">{t("smart.resultsHint")}</p></div></div>
              {result.configs.map((config) => <SmartResultCard key={config.key} config={config} budget={input.budget} onLoad={handleLoad} onRefresh={generate} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
