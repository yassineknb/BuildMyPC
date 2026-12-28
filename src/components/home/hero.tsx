"use client";
import Link from "next/link";
import {useBuildStore} from "@/lib/store";
import {useMounted} from "@/lib/use-mounted";
import {useState,useEffect} from "react";
import {ArrowRight, CircleCheck, Zap, Pause, Play, Plus, WandSparkles} from "lucide-react";
import {PRESET_BUILDS,presetName} from "@/lib/sample-builds";
import { initialPrices, useLive } from "@/lib/live-prices";
import {getProduct} from "@/lib/catalog";
import {computePricing,resolveParts,effectivePrice} from "@/lib/pricing";
import {analyzeCompatibility} from "@/lib/compatibility";

import {useI18n,formatMad} from "@/lib/i18n";

const messages={
 en:["Build your PC","in 3D","Pick my parts","PC parts","Price comparison","Compatibility checks","Value your PC","Listings","Builds","Start with a build","Pick a build, then customize the parts.","Start from scratch","Example gaming PC","Pause","Play"],
 fr:["Configurateur PC","et composants 3D","Créer mon PC","composants","Comparateur de prix","Compatibilité","Valeur du PC","Offres","Configs","Démarrage rapide","Choisis une config et personnalise ses composants.","Partir de zéro","Exemple de PC gamer","Pause","Lecture"],
 ar:["تجميع حاسوب","واختيار القطع","ابدأ التجميع","قطعة","مقارنة الأسعار","فحص التوافق","تقييم الحاسوب","عرض","تجميعات","بداية سريعة","اختر تجميعة ثم خصص القطع.","ابدأ من الصفر","مثال لحاسوب ألعاب","إيقاف","تشغيل"]
};
const angles=[2,4,6,4];
const art=[1,2,8,6];
export function HomeHero(){
 const {t,locale,d}=useI18n(),m=messages[locale];
 const hasParts=useBuildStore(s=>s.hasHydrated&&Object.values(s.current.components).some(Boolean));
 const mounted=useMounted();
 const resume=mounted&&hasParts;
 const prices=mounted?undefined:initialPrices;
 const [step,next]=useState(0),[paused,pause]=useState(false);
 useEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)pause(true)},[]);
 useEffect(()=>{if(paused)return;const id=setInterval(()=>next(i=>(i+1)%angles.length),4200);return()=>clearInterval(id)},[paused]);
 useLive(s=>s.rows);
 const build=PRESET_BUILDS[0];
 const pricing=(b:typeof build)=>computePricing(b.components,b.mode,prices,b.budget);
 const stats=pricing(build);
 const status=analyzeCompatibility(resolveParts(build.components)).status;
 return <>
 <section className="showcase">
 <div className="perspective-floor"/>
 <div className="scene">
 <div className="pitch">
 <h1>{d?"جمّع حاسوبك":m[0]}<br/>{d?"وشوفو فـ 3D":m[1]}</h1>
 <p className="hero-help">{d?"اختار القطع براسك ولا قول لينا شحال باغي تصرف ونقترحو عليك تجميعة.":{en:"Choose your own parts or tell us your budget and we’ll suggest a PC.",fr:"Choisissez vos pièces ou indiquez votre budget pour obtenir des suggestions.",ar:"اختر قطعك أو حدّد ميزانيتك لنقترح عليك تجميعة."}[locale]}</p>
 <div className="main-actions"><Link href="/smart-build" className="glass-action"><WandSparkles size={17} color="#15bdf2"/>{d?"عاونّي نختار":{en:"Help me choose",fr:"Aidez-moi à choisir",ar:"ساعدني في الاختيار"}[locale]}</Link><Link href="/builder" className="btn btn-primary">{resume?{en:"Continue build",fr:"Continuer",ar:"أكمل التجميعة"}[locale]:d?"نختار القطع":m[2]}<ArrowRight size={21}/></Link></div>
 <Link className="tour-link" href="/showroom"><Play size={16}/>{{en:"Explore a finished PC in 3D",fr:"Explorer un PC complet en 3D",ar:"استكشف حاسوبًا ثلاثي الأبعاد"}[locale]} →</Link>
 </div>
 <div className="machine">
 {[2,4,6].map(i=><img key={i} alt={i===angles[step]?m[12]:""} className="machine-photo" data-on={i===angles[step]} src={"/images/gaming"+i+".webp"}/>)}
 <Link className="bill" href={"/builder?preset="+build.id}>
 <div><span><CircleCheck size={14}/>{t("compat.status."+status)}</span><span><Zap size={14}/>{stats.powerEstimate}W</span><strong>Total {formatMad(stats.total,locale)}</strong></div>
 <ul>{["gpu","cpu","motherboard","ram","case","cooler"].map(key=>{
 const item=build.components[key]!,p=getProduct(item.productId)!;
 return <li key={key}><img src={"/parts/"+p.id+".webp"} alt=""/><b>{p.name.replace(/^(NVIDIA GeForce |Intel Core |AMD )/,"")}</b><span>{formatMad(effectivePrice(p,item.condition,prices)!,locale)}</span></li>
 })}</ul>
 </Link>
 <button className="cycle" aria-label={paused?m[14]:m[13]} onClick={()=>pause(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
 </div>
 </div>
 </section>
 <section id="quick" className="quick">
 <div><h2>{m[9]}</h2><p>{m[10]}</p><div className="dotfield"/><Link href="/builder?category=cpu&fresh=1" className="glass-action"><Plus size={16}/>{m[11]}</Link></div>
 <div className="recipes">{PRESET_BUILDS.map((b,i)=><Link href={"/builder?preset="+b.id} key={b.id}>
 <img src={"/images/gaming"+art[i]+".webp"} alt=""/><h3>{presetName(b,locale)}</h3><strong>{formatMad(pricing(b).total,locale)}</strong>
 {["gpu","cpu","ram"].map(k=><small key={k}>{getProduct(b.components[k]?.productId)?.name}</small>)}
 </Link>)}</div>
 </section>
 <p className="quote-note">{t("common.estimatedNote")}</p>
 </>
}
