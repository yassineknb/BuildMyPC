"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {Guide,StockNotice} from "./guide";import {Benchmarks} from "./benchmarks";import {uid} from "@/lib/utils";import {effectivePrice} from "@/lib/pricing";
import Link from "next/link";
import {models} from "@/lib/models";
import {record} from "@/lib/commerce";
import {Tower} from "../tower";
import {CategoryIcon} from "../category-icon";
import {getProduct} from "@/lib/catalog";
import {resolveParts} from "@/lib/pricing";
import {analyzeCompatibility} from "@/lib/compatibility";
import { Plus, Boxes, Save, Settings2, CircleCheck, Cpu, Zap, X, Gauge, BookOpen, ShoppingBag, ChartNoAxesCombined, ArrowUpRight, Pencil, Share2 } from "lucide-react";
import { CORE_CATEGORIES } from "@/lib/catalog";
import { computePricing } from "@/lib/pricing";
import { useBuildStore } from "@/lib/store";
import { useI18n, formatMad } from "@/lib/i18n";
import { isSavedBuild } from "@/lib/build-view";
import { PRESET_BY_ID, presetName } from "@/lib/sample-builds";
import { buildToCsv, buildToJson, downloadFile, shareUrl } from "@/lib/build-io";

import { BuilderToolbar } from "@/components/builder/toolbar";
import { BuilderBrowser } from "@/components/builder/browser";

import { BuilderOverlays } from "@/components/builder/overlays";
import { CATEGORY_IDS } from "@/lib/types";
import type { CategoryId, MarketMode } from "@/lib/types";

const ALL_CATEGORIES: CategoryId[] = [...CORE_CATEGORIES, ...CATEGORY_IDS.filter((category) => !CORE_CATEGORIES.includes(category))];

export function BuilderWorkbench() {
  const { t, locale } = useI18n();
  const searchParams = useSearchParams();
  const current = useBuildStore((state) => state.current);
  const saved = useBuildStore(state=>isSavedBuild(state.current,state.savedBuilds));
  const overrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const setHasHydrated = useBuildStore((state) => state.setHasHydrated);
  const setComponent = useBuildStore((state) => state.setComponent);
  const removeComponent = useBuildStore((state) => state.removeComponent);
  const setCondition = useBuildStore((state) => state.setCondition);
  const setName = useBuildStore((state) => state.setName);
  const setMode = useBuildStore((state) => state.setMode);
  const setBudget = useBuildStore((state) => state.setBudget);
  const setUseCase = useBuildStore((state) => state.setUseCase);
  const resetBuild = useBuildStore((state) => state.resetBuild);
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const saveCurrent = useBuildStore((state) => state.saveCurrent);

  const [expert,setExpert]=useState(false);useEffect(()=>{try{setExpert(localStorage.getItem("buildmypc.level")==="expert")}catch{}},[]);
 const [choosing,choose]=useState(false);
  const [settings,configure]=useState(false);
  const [active, setActive] = useState<CategoryId>("cpu");
  const chooser=useRef<HTMLDivElement>(null);
  const select=(id:CategoryId)=>{setActive(id);choose(true)};
  useEffect(()=>{
    if(!choosing)return;
    const panel=chooser.current;
    panel?.focus({preventScroll:true});
    if(window.matchMedia("(max-width:900px)").matches)panel?.scrollIntoView({block:"start"});
    else window.scrollTo(0,0);
    const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"&&!document.querySelector('[role="dialog"]'))choose(false)};
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[choosing,active]);

  const [summaryOpen, setSummaryOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const applied = useRef(false);

  useEffect(() => {
    if (!hasHydrated) {
      const timer = window.setTimeout(() => setHasHydrated(true), 600);
      return () => window.clearTimeout(timer);
    }
    if (applied.current) return;
    applied.current = true;
    const preset = searchParams.get("preset");
    if (preset && PRESET_BY_ID.has(preset)) { window.history.replaceState(null,"","/builder"); if(!saved && Object.values(current.components).some(Boolean)&&!window.confirm(t("builder.resetConfirm")))return;loadBuild({...PRESET_BY_ID.get(preset)!,name:presetName(PRESET_BY_ID.get(preset)!,locale),budget:null,id:uid("preset")}); return; }
    if(searchParams.get("fresh")==="1"){window.history.replaceState(null,"","/builder");if(!saved && Object.values(current.components).some(Boolean) && !window.confirm(t("builder.resetConfirm")))return;resetBuild()}
    const category = searchParams.get("category");
    if (category && CATEGORY_IDS.includes(category as CategoryId)) select(category as CategoryId);
    const mode = searchParams.get("mode");
    if (mode === "new" || mode === "used" || mode === "hybrid") setMode(mode as MarketMode);
  }, [hasHydrated, searchParams, loadBuild, setMode, setHasHydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!shareOpen && !summaryOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setShareOpen(false); setSummaryOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shareOpen, summaryOpen]);

  const selectedCount = ALL_CATEGORIES.filter((category) => current.components[category]).length;
  const quickPricing = computePricing(current.components, current.mode, overrides, current.budget ?? null);

  const addProduct = (category: CategoryId, productId: string, condition: "new" | "used") => {
    setComponent(category, productId, condition);record("part","buildmypc",productId);choose(false);window.scrollTo(0,0);
    const nextCore = CORE_CATEGORIES.find((item) => item !== category && !current.components[item]);
    if (nextCore) setActive(nextCore);
    setToast(t("builder.addedToast", { category: t("category." + category) }));
  };

  const handleSave = () => { record("save"); saveCurrent(current.name==="Mon build"?text[0]:current.name); setToast(t("builder.savedToast")); };
  const openShare = () => { record("share"); setShareLink(shareUrl(current)); setShareOpen(true); };
  const copyShare = async () => {
    try { await navigator.clipboard.writeText(shareLink); setToast(t("builder.sharedToast")); }
    catch { setToast(t("builder.copyManually")); }
  };
  const handleExport = (format: "csv" | "json") => {
    if (format === "csv") downloadFile(buildToCsv(current, overrides), "buildmypc-build.csv", "text/csv;charset=utf-8");
    else downloadFile(JSON.stringify(buildToJson(current, overrides), null, 2), "buildmypc-build.json", "application/json");
  };


  const status=analyzeCompatibility(resolveParts(current.components)).status;
  const text={
    en:["My PC","Choose a","Next","Change","Your parts","Optional extras","Start with a case or pick any part below.","Check your parts","Build settings","Choose your parts"],
    fr:["Mon PC","Choisir","Ensuite","Modifier","Vos composants","Options","Choisissez un boîtier ou un autre composant.","Vérifier la config","Réglages","Choisir les composants"],
    ar:["حاسوبـي","اختر","التالي","تغيير","قطعك","إضافات اختيارية","ابدأ بالصندوق أو اختر أي قطعة أدناه.","راجع القطع","الإعدادات","اختر القطع"]
  }[locale];
  const add={en:"Add",fr:"Ajouter",ar:"إضافة"}[locale];
  return <div className="bench"><h1 className="sr-only">{t("nav.builder")}</h1>
    <nav className="bench-links">
    {([["builder",Boxes],["catalog",Cpu],["saved",Save],["smart-build",Zap],["upgrade",ArrowUpRight]] as const).map(([path,Icon])=><Link key={path} href={"/"+path}><Icon size={17}/>{t("nav."+(path==="smart-build"?"smart":path))}</Link>)}
    </nav>
    <div className="bench-content">
     <div className="bench-name"><button onClick={()=>configure(!settings)}>{!current.name.trim()||current.name==="Mon build"?text[0]:current.name}<Pencil size={15}/></button>
     <Link href="/saved">{t("nav.saved")}</Link><button className="btn btn-secondary btn-sm" disabled={!selectedCount} onClick={handleSave}><Save size={15}/>{saved?{en:"Saved",fr:"Enregistré",ar:"محفوظ"}[locale]:t("builder.save")}</button></div>
     {settings&&<BuilderToolbar build={current} onName={setName} onMode={setMode} onBudget={setBudget} onUseCase={setUseCase} onReset={() => { if (window.confirm(t("builder.resetConfirm"))) resetBuild(); }} />}
     <Guide build={current} overrides={overrides} expert={expert} setExpert={v=>{setExpert(v);try{localStorage.setItem("buildmypc.level",v?"expert":"beginner")}catch{}}} select={select} review={()=>setSummaryOpen(true)} apply={addProduct} settings={()=>configure(!settings)} choosing={choosing}/>
 <div className="bench-grid">
      <section className="bench-view">
       <div className="meters"><button onClick={()=>setSummaryOpen(true)}>{formatMad(quickPricing.total,locale)}</button><button onClick={()=>setSummaryOpen(true)}><CircleCheck size={15}/>{t("compat.status."+status)}</button><span><Zap size={15}/>{quickPricing.powerEstimate}W</span></div>
       {selectedCount>0&&<Link href="/shop" className="btn btn-primary quote-launch">{{en:"Get a quote",fr:"Demander un devis",ar:"اطلب عرض سعر"}[locale]} →</Link>}
       <div className="bench-buttons">{!selectedCount&&<Link href="/showroom">{{en:"See a finished PC",fr:"Voir un PC complet",ar:"شاهد حاسوبًا جاهزًا"}[locale]} ↗</Link>}<button onClick={openShare}><Share2 size={15}/>{t("builder.share")}</button><button onClick={()=>setSummaryOpen(true)}>{t("builder.viewSummary")}</button><button onClick={()=>configure(!settings)}><Settings2 size={16}/>{t("nav.settings")}</button></div>

       <div className="bench-photo"><Tower build={current}/></div><StockNotice components={current.components}/><Benchmarks id={current.components.gpu?.productId}/>
      </section>
      {choosing?<div className="choose-panel" ref={chooser} tabIndex={-1} role="region" aria-label={t("category."+active)} key={active}><button className="close-choose" aria-label={t("common.close")} onClick={()=>{choose(false);window.scrollTo(0,0)}}><X size={16}/>{t("common.close")}</button><BuilderBrowser active={active} components={current.components} mode={current.mode} useCase={current.useCase ?? null} overrides={overrides}
          onAdd={addProduct} onRemove={k=>{removeComponent(k);choose(false);window.scrollTo(0,0)}} onCondition={setCondition} /></div>:<aside className="parts-list">
       <div><b><Boxes size={16}/>{text[4]} · {selectedCount}</b><Link href="/prices">{t("nav.prices")}</Link></div>
       {ALL_CATEGORIES.map(k=>{
        const p=getProduct(current.components[k]?.productId);
        const cond=current.components[k]?.condition??"new",price=p?effectivePrice(p,cond,overrides):null;return <button key={k} onClick={()=>select(k)} data-active={choosing?active===k:!selectedCount&&k==="cpu"}>
         {p?<img src={"/parts/"+p.id+".webp"} alt=""/>:<CategoryIcon category={k} className="h-4 w-4"/>}
         <span>{t("category."+k)}{p&&<small>{p.name}{models[p.id]&&<strong className="model-tag">3D</strong>}</small>}{p&&<small>{price===null?"—":formatMad(price,locale)} · {t("builder.condition."+cond)}</small>}{!CORE_CATEGORIES.includes(k)&&!p&&<small>{text[5]}</small>}</span>
         <b>{p?<>{text[3]}<Pencil size={12}/></>:<><Plus size={13}/>{add}</>}</b></button>
       })}
       <p>{t("common.estimatedNote")}</p>
      </aside>}
     </div>
    </div>
      <BuilderOverlays summaryOpen={summaryOpen} shareOpen={shareOpen} build={current} overrides={overrides} shareLink={shareLink} toast={toast}
        onCloseSummary={() => setSummaryOpen(false)} onCloseShare={() => setShareOpen(false)}
        onEdit={select} onSave={handleSave} onShare={()=>{setSummaryOpen(false);openShare()}} onExport={handleExport} onCopy={copyShare} />
    </div>;
}
