"use client";
import Link from "next/link";
import {useMemo} from "react";
import {useI18n,formatMad} from "@/lib/i18n";
import {nextDecision,steps} from "@/lib/advice";
import {computePricing,type OverridesMap} from "@/lib/pricing";
import type {Build,CategoryId} from "@/lib/types";
import {getProduct} from "@/lib/catalog";
import {stockRank} from "@/lib/market";

const copy={
 en:["Beginner","Expert","parts chosen","Choose","Review your PC","Help me choose by budget","Fix this first","Replace","with","Switch part","Possible saving","left","over budget","Check stock","Part prices missing","See every part and filter below.","Start with the processor. It determines which motherboard and memory you can use.","Set a budget","Check these listings before buying","Sold out or unconfirmed","How it works"],
 fr:["Débutant","Expert","pièces choisies","Choisir","Vérifier mon PC","Choisir selon mon budget","À corriger en priorité","Remplacer","par","Changer la pièce","Économie possible","restants","hors budget","Vérifier le stock","Prix manquants","Toutes les pièces et les filtres sont accessibles ci-dessous.","Le processeur détermine les cartes mères et la mémoire compatibles.","Fixer un budget","Vérifiez ces offres avant achat","Rupture ou disponibilité incertaine","Comment ça marche"],
 ar:["مبتدئ","خبير","قطع مختارة","اختر","راجع حاسوبك","ساعدني حسب ميزانيتي","أصلح هذا أولاً","استبدل","بـ","بدّل القطعة","توفير محتمل","متبقي","فوق الميزانية","تحقق من المخزون","أسعار ناقصة","ستجد جميع القطع والفلاتر أدناه.","ابدأ بالمعالج فهو يحدد اللوحة الأم والذاكرة المتوافقتين.","حدد الميزانية","راجع هذه العروض قبل الشراء","نفد المخزون أو لم يتم التأكيد","كيف يعمل"]
};
export function StockNotice({components}:{components:Build["components"]}){
 const {locale}=useI18n(),c=copy[locale];
 const items=Object.values(components).filter(v=>v&&stockRank(v.productId,v.condition)>1);
 if(!items.length)return null;
 return <details className="stock-note"><summary>{c[19]} · {items.length}</summary><p>{c[18]}</p>
 {items.map(v=>{const p=getProduct(v?.productId);return p&&<Link key={p.id} href={"/catalog/"+p.slug}>{p.name} ↗</Link>})}</details>
}
export function Guide({build,overrides,expert,setExpert,select,review,apply,settings,choosing}:{build:Build;overrides:OverridesMap;expert:boolean;setExpert:(b:boolean)=>void;select:(k:CategoryId)=>void;review:()=>void;apply:(k:CategoryId,id:string,condition:"new"|"used")=>void;settings:()=>void;choosing:boolean}){
 const {locale,t}=useI18n(),c=copy[locale];
 const {category:k,issue,swap,completed}=useMemo(()=>nextDecision(build,overrides),[build,overrides]);
 const price=computePricing(build.components,build.mode,overrides,build.budget??null);
 const left=(build.budget??0)-price.total;
 const label=k?t("category."+k):"";
 return <section className="coach" aria-label={c[20]}>
 <div className="coach-top"><div role="group" aria-label={c[20]}>{[false,true].map((v,i)=><button key={i} aria-pressed={v===expert} onClick={()=>setExpert(v)}>{c[i]}</button>)}</div>
 <span>{completed}/{steps.length} {c[2]}</span>
 <button className="money-link" onClick={settings} data-over={!!build.budget&&left<0}>{price.knownPrices<price.totalSlots?c[14]:build.budget?formatMad(Math.abs(left),locale)+" "+c[left<0?12:11]:c[17]}</button></div>
 {!expert&&<progress value={completed} max={steps.length} aria-label={c[2]}/>}
 {!choosing&&(!expert||issue)&&<div className="coach-row" aria-live="polite"><div><strong>{issue?c[6]:k?label:c[4]}</strong>
 <p>{issue?t("compat."+issue.code,issue.params):k?completed?t("category."+k+".desc"):c[16]:{en:"Your eight main parts are selected. Review prices and shop availability, then save your list.",fr:"Vos huit pièces principales sont choisies. Vérifiez les prix et le stock, puis enregistrez la liste.",ar:"اخترت القطع الثماني الأساسية. راجع الأسعار والتوفر ثم احفظ قائمتك."}[locale]}</p>
 {!completed&&!issue&&<Link href={"/smart-build"+(build.budget?"?budget="+build.budget:"")}>{c[5]} ↗</Link>}</div>
 <button className="btn btn-primary" onClick={()=>k?select(k):review()}>{k?c[3]+" · "+label:c[4]} →</button></div>}
 {!choosing&&swap&&(issue||!expert)&&<div className="coach-row swap-line"><div>{!issue&&<strong>{c[10]} · {formatMad(swap.saved,locale)}</strong>}<p>{c[7]} {getProduct(build.components[swap.category]?.productId)?.name} {c[8]} {swap.name} · {formatMad(swap.cost,locale)} {swap.stock>1?" · "+c[13]:""}</p></div>
 <button className="btn btn-secondary" onClick={()=>apply(swap.category,swap.id,swap.condition)}>{c[9]}</button></div>}
 </section>
}
