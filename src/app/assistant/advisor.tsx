"use client";
import Link from "next/link";
import {useState} from "react";
import {useI18n,formatMad} from "@/lib/i18n";
import {intent,recommend} from "@/lib/local-advisor";
import {energyCost} from "@/lib/morocco";
import {USE_CASE_IDS,type UseCaseId} from "@/lib/types";
import {shareUrl} from "@/lib/build-io";
import {useLive} from "@/lib/live-prices";
import {market} from "@/lib/market";
import {OfferLink} from "@/components/commerce/offer-link";

const copy={
 en:["What do you need your PC for?","Local planner · no external AI. Parts only. Shipping and accessories are extra.","For example, programming and study, 10,000 MAD","Budget in MAD","Use","Allow used parts","Find a PC","No complete match yet. Try changing your requirements or ask a shop.","Estimated tower cost","recent in-stock matches","Review exact models, compatibility warnings and stock before ordering.","Review this build","Monthly electricity cost","Average power at the wall (W)","Hours per day","Your energy rate (MAD/kWh)","30 days, excluding fixed charges. Use a measured average, not the power supply rating.","For study, prioritize memory and a reliable drive. For games, compare graphics cards at your screen resolution. Verify software support before paying for AI hardware.","Prices changed. Recalculate before choosing.","Show estimated options","Upgrade your current PC"],
 fr:["Quel PC vous faut-il ?","Conseiller local sans IA externe. Tour seule, hors livraison et accessoires.","Exemple : programmation et études, 10 000 DH","Budget en DH","Usage","Accepter l’occasion","Trouver un PC","Pas de configuration complète. Modifiez les critères ou demandez un devis.","Estimation de la tour","offres récentes en stock","Vérifiez les références, la compatibilité et le stock avant de commander.","Vérifier cette configuration","Coût électrique mensuel","Consommation moyenne à la prise (W)","Heures par jour","Votre tarif (MAD/kWh)","30 jours hors frais fixes. Utilisez la consommation mesurée à la prise.","Pour les études, privilégiez la mémoire et le stockage. Pour le jeu, comparez les cartes à la résolution de votre écran. Vérifiez les logiciels pour l’IA.","Prix modifiés. Relancez la recherche.","Voir les estimations","Améliorer mon PC"],
 ar:["لماذا تحتاج الحاسوب؟","مساعد محلي بدون ذكاء اصطناعي خارجي. الثمن لا يشمل التوصيل والملحقات.","مثلاً البرمجة والدراسة بـ 10000 درهم","الميزانية بالدرهم","الاستخدام","قبول المستعمل","اقترح حاسوباً","لم نجد تجميعة كاملة. غيّر الشروط أو اطلب عرضاً.","تقدير ثمن الحاسوب","عروض حديثة متوفرة","تحقق من الموديلات والتوافق والتوفر قبل الطلب.","راجع التجميعة","تكلفة الكهرباء شهرياً","متوسط الاستهلاك بالواط","ساعات يومياً","تعريفتك بالدرهم لكل كيلوواط ساعة","30 يوماً دون الرسوم الثابتة. استعمل الاستهلاك الفعلي من المقبس.","للدراسة ركّز على الذاكرة والتخزين. للألعاب قارن البطاقات بدقة شاشتك. تأكد من دعم البرامج للذكاء الاصطناعي.","تغيرت الأثمنة، أعد الحساب.","شاهد التقديرات","طوّر حاسوبك"],
 ary:["فاش باغي تستعمل البيسي؟","هاد المساعد كيخدم هنا بلا ذكاء اصطناعي خارجي. الثمن ديال الوحدة بلا توصيل ولا لوازم.","مثلاً بغيت نقرا ونبرمج بـ 10000 درهم","شحال عندك بالدرهم؟","الاستعمال","حتى المستعمل","قلب ليا على تجميعة","ما لقيناش تجميعة كاملة. بدّل الشروط ولا طلب الثمن من المحل.","الثمن التقريبي","عروض تأكدنا أنها متوفرة دابا","شوف الموديل والتوافق وسول المحل على الستوك قبل ما تخلص.","شوف التجميعة","شحال غادي تخلص فالضو فالشهر؟","شحال كيستهلك بالواط فالمتوسط؟","السوايع فالنهار","الثمن ديالك للكيلوواط ساعة","على 30 يوم بلا المصاريف الثابتة. دخل الاستهلاك الحقيقي من البريزة.","للقراية ركّز على الرام والتخزين. للعب قارن الكارطات على حساب الشاشة. للذكاء الاصطناعي شوف شنو كيطلب البرنامج.","تبدلات الأثمنة. عاود الحساب.","شوف الأثمنة التقريبية","طوّر البيسي ديالك"]
};
export function Advisor(){
 const {locale,language,t}=useI18n(),c=copy[language];
 const [budget,set]=useState(""),[use,goal]=useState<UseCaseId>("gaming-1080p"),[used,allow]=useState(false),[upgrade,up]=useState(false);
 const [answer,result]=useState<ReturnType<typeof recommend>|undefined>(),[snapshot,stamp]=useState("");
 const [power,watts]=useState(""),[hours,duration]=useState(""),[price,tariff]=useState("");
 const cost=power&&hours&&price?energyCost(+power,+hours,+price):null;
 const live=useLive(s=>s.offers);
 const signature=()=>JSON.stringify(Object.values(live).flat().map(x=>[x.stock,x.price]));
 const stale=!!answer&&signature()!==snapshot;
 const link="/smart-build?budget="+budget+"&useCase="+use+"&mode="+(used?"hybrid":"new");
 return <div className="trade container-page"><h1>{c[0]}</h1><p>{c[1]}</p>
 <div className="trade-grid"><div className="trade-card">
 <form className="grid gap-3" onSubmit={e=>{e.preventDefault();stamp(signature());result(recommend(+budget,use,used))}}>
 <label>{c[2]}<input className="input" maxLength={160} onChange={e=>{const a=intent(e.target.value);if(a.budget)set(String(a.budget));if(a.useCase)goal(a.useCase);allow(a.used);up(a.upgrade);result(undefined)}}/></label>
 <label>{c[3]}<input required className="input" type="number" min="2000" max="100000" value={budget} onChange={e=>{set(e.target.value);result(undefined)}}/></label>
 <label>{c[4]}<select className="input" value={use} onChange={e=>{goal(e.target.value as UseCaseId);result(undefined)}}>{USE_CASE_IDS.map(k=><option key={k} value={k}>{t("useCase."+k)}</option>)}</select></label>
 <label className="trade-check"><input type="checkbox" checked={used} onChange={e=>{allow(e.target.checked);result(undefined)}}/>{c[5]}</label>
 {upgrade&&<Link className="trade-back" href="/upgrade">{c[20]} →</Link>}
 <button className="btn btn-primary">{c[6]}</button></form>
 <div aria-live="polite">{stale?<p>{c[18]}</p>:answer===null?<><p>{c[7]}</p><Link className="trade-back" href={link}>{c[19]} →</Link></>:answer&&<>
 <h2>{c[8]} · {formatMad(answer.total,locale)}</h2><p>{answer.fresh}/{answer.rows.length} {c[9]} · {answer.power} W</p>
 <p>{c[10]}</p>{answer.check.issues.filter(i=>i.severity==="warning").map((i,n)=><p key={n}>{t("compat."+i.code,i.params)}</p>)}
 {answer.rows.map(r=><details key={r.product.id}><summary>{r.product.name} · {formatMad(r.price!,locale)}</summary>
 {market[r.product.id].filter(o=>o.condition===r.condition&&o.stock!=="OutOfStock").map(o=><OfferLink key={o.url} className="block py-2" url={o.url}>{new URL(o.url).hostname} · {formatMad(o.price,locale)} ↗</OfferLink>)}
 <Link href={"/catalog/"+r.product.slug}>{t("catalog.details")} →</Link></details>)}
 <Link className="trade-back" href={shareUrl(answer.build)}>{c[11]} →</Link></>}</div>
 <p>{c[17]}</p></div>
 <section className="trade-card"><h2>{c[12]}</h2>
 {([ [power,watts],[hours,duration],[price,tariff] ] as const).map(([v,fn],i)=><label key={i}>{c[13+i]}<input className="input" type="number" min="0" max={i===1?24:undefined} step="any" value={v} onChange={e=>fn(e.target.value)}/></label>)}
 {cost&&<strong>{cost.kwh.toFixed(2)} kWh · {cost.cost.toFixed(2)} MAD</strong>}<p>{c[16]}</p>
 <Link href="/upgrade" className="trade-back">{c[20]} →</Link><Link href="/compare" className="trade-back">{t("nav.compare")} →</Link>
 </section></div></div>
}
