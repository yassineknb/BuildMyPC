"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ArrowLeft,ArrowUpRight,MessageCircle} from "lucide-react";
import {useBuildStore} from "@/lib/store";
import {useLive} from "@/lib/live-prices";
import {formatMad,useI18n} from "@/lib/i18n";
import {makePartsList,progressFor} from "@/lib/build-view";
import {analyzeCompatibility} from "@/lib/compatibility";
import {shareUrl} from "@/lib/build-io";
import {computePricing,resolveParts} from "@/lib/pricing";
import {domain,contacts,owner,plan,record,storeChoices,wa} from "@/lib/commerce";
import {OfferLink} from "./offer-link";

const words={
 en:["Back to builder","Shop your build","Start by choosing your parts","Compare shops","All shops · Stock first, then price","Only confirmed in stock","Estimated subtotal","parts priced","in stock","shops","Unavailable here","Check stock","In stock","On order","Request a quote","Ask about assembly and testing","Recipient","BuildMyPC · Buying help","Preview your message","Continue to WhatsApp","You choose whether to send. A quote is free to request. Ask the seller to confirm stock, warranty and delivery before paying.","Some required parts are missing.","Resolve compatibility errors before buying.","Hello, could you quote these PC parts? Please confirm the exact models, stock, warranty and delivery fees.","Please include assembly and testing as separate costs.","Prices exclude delivery and assembly. Personal price edits are excluded. Shop matches may differ from the exact edition shown.","This will ask about the full list, including missing items. The shop may only carry some parts.","Shop listings are independent. No paid placement.","Help me choose","Please check the compatibility of these parts."],
 fr:["Retour au configurateur","Acheter les pièces","Commencez par choisir vos pièces","Comparer les boutiques","Toutes · Disponibilité puis prix","En stock confirmé uniquement","Sous-total estimé","pièces chiffrées","en stock","boutiques","Indisponible ici","Stock à vérifier","En stock","Sur commande","Demander un devis","Demander le montage et les tests","Destinataire","BuildMyPC · Aide à l’achat","Aperçu du message","Continuer sur WhatsApp","Vous décidez de l’envoi. La demande de devis est gratuite. Vérifiez le stock, la garantie et la livraison avant de payer.","Il manque des pièces essentielles.","Corrigez les incompatibilités avant l’achat.","Bonjour, puis-je avoir un devis pour ces pièces ? Merci de confirmer les références, le stock, la garantie et les frais de livraison.","Merci de chiffrer le montage et les tests séparément.","Hors livraison, montage et prix personnalisés. Les versions proposées peuvent différer du modèle affiché.","La demande porte sur la liste complète. Certaines pièces peuvent manquer chez ce vendeur.","Boutiques indépendantes. Aucun placement payant.","Aidez-moi à choisir","Merci de vérifier la compatibilité des pièces."],
 ar:["العودة إلى التجميع","شراء قطع تجميعتك","ابدأ باختيار القطع","مقارنة المتاجر","كل المتاجر · التوفر ثم السعر","المتوفر المؤكد فقط","المجموع التقديري","قطع مسعّرة","متوفرة","متاجر","غير متاح هنا","تحقق من المخزون","متوفر","حسب الطلب","طلب عرض سعر","طلب التركيب والاختبار","المستلم","BuildMyPC · مساعدة في الشراء","معاينة الرسالة","المتابعة إلى واتساب","أنت تختار إرسال الرسالة. طلب العرض مجاني. تأكد من التوفر والضمان والتوصيل قبل الدفع.","بعض القطع الأساسية ناقصة.","عالج مشاكل التوافق قبل الشراء.","السلام عليكم، أريد عرض سعر لهذه القطع مع تأكيد الموديلات والتوفر والضمان وتكلفة التوصيل.","يرجى تحديد تكلفة التركيب والاختبار بشكل منفصل.","لا يشمل المجموع التوصيل والتركيب أو أسعارك المخصصة. قد تختلف النسخة المعروضة لدى المتجر.","سيشمل الطلب جميع القطع وقد لا تتوفر كلها عند هذا البائع.","المتاجر مستقلة ولا تدفع مقابل الترتيب.","ساعدني في الاختيار","يرجى التحقق من توافق القطع."]
};
export function Shopping(){
 const {locale,t}=useI18n(),w=words[locale];
 const build=useBuildStore(s=>s.current),ready=useBuildStore(s=>s.hasHydrated);
 const offers=useLive(s=>s.offers);
 const [store,choose]=useState(""),[stock,filter]=useState(false),[assembly,setAssembly]=useState(false);
 const [cheap,setCheap]=useState(false),[service,pick]=useState(0),[notes,note]=useState(""),[include,attach]=useState(false);
 const c={
 en:["Lowest listed prices","Budget","Print / save PDF","Quote for selected parts","Help choosing parts","Upgrade advice","Add a note","Include a link with parts only","Estimate","Jump to quote","Checked","Unverified","Remaining","Over budget","Full parts list"],
 fr:["Prix les plus bas","Budget","Imprimer / PDF","Devis des pièces","Aide au choix","Conseil de mise à niveau","Ajouter une note","Joindre le lien des pièces seules","Estimation","Accéder au devis","Vérifié","Non vérifié","Restant","Dépassement","Liste complète"],
 ar:["أقل الأسعار المدرجة","الميزانية","طباعة / حفظ PDF","عرض سعر القطع","مساعدة في الاختيار","نصيحة للترقية","أضف ملاحظة","إرفاق رابط القطع فقط","تقدير","انتقل إلى الطلب","تم التحقق","غير مؤكد","المتبقي","فوق الميزانية","كل القطع"]
 }[locale];
 const [recipient,setRecipient]=useState("buildmypc"),[ref,setRef]=useState("");
 const key=JSON.stringify(build.components)+recipient+build.id;
 useEffect(()=>{record("compare")},[]);
 useEffect(()=>{
   const make=()=>"BM-"+Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>b.toString(16).padStart(2,"0")).join("").toUpperCase();
   const id="buildmypc.quote."+key;
   try{
    const existing=JSON.parse(sessionStorage.getItem(id)||"null");
    if(existing?.until>Date.now()&&/^BM-[A-Z0-9]{8}$/.test(existing.ref)){setRef(existing.ref);return}
    const ref=make();setRef(ref);sessionStorage.setItem(id,JSON.stringify({ref,until:Date.now()+86400000}))
   }catch{setRef(make())}
 },[key]);
 if(!ready)return <div className="container-page py-8" aria-busy="true">…</div>;
 const rows=makePartsList(build.components);
 if(!rows.length)return <div className="container-page trade"><h1>{w[2]}</h1><Link className="btn btn-primary" href="/smart-build">{w[28]} →</Link></div>;
 const stores=storeChoices(rows,offers,stock);
 const result=plan(rows,offers,store,stock,cheap);
 const stats=computePricing(build.components,build.mode,{},build.budget);
 const complete=stats.knownPrices===rows.length;
 const sum=complete?formatMad(stats.total,locale):"—";
 const diff=build.budget!=null?build.budget-stats.total:null;
 const fit=analyzeCompatibility(resolveParts(build.components)).status;
 const warning=analyzeCompatibility(resolveParts(build.components)).status==="incompatible"?w[22]:progressFor(build).next?w[21]:"";
 const message=[service?c[3+service]:w[23],"",...rows.map(({product,condition})=>"• "+product.name+" ("+t("builder.condition."+condition)+")"),"",...(complete?[c[8]+" · "+sum]:[]),w[29],notes.trim(),include?shareUrl({...build,name:"PC",budget:null,useCase:null}):"",...(assembly?[w[24]]:[]),"BuildMyPC.ma · "+ref].join("\n");
 return <div className="container-page trade">
  <Link className="trade-back" href="/builder"><ArrowLeft size={16}/>{w[0]}</Link>
  <h1>{w[1]}</h1>
  {warning&&<Link className="trade-warning" href="/builder">{warning} →</Link>}
  <div className="trade-card mb-5">
    <h2>{progressFor(build).next?w[6]:c[14]} · {c[8]} {sum}</h2>
    <p>{t("compat.status."+fit)} · {stats.powerEstimate} W {diff!==null&&complete&&<> · {c[1]} {formatMad(build.budget!,locale)} · <strong>{c[diff>=0?12:13]} {formatMad(Math.abs(diff),locale)}</strong></>}</p>
    <div className="flex gap-3 flex-wrap"><a href="#quote" className="btn btn-primary">{c[9]} ↓</a><button className="btn btn-secondary" onClick={()=>window.print()}>{c[2]}</button></div>
  </div>
  <div className="trade-grid">
   <section className="trade-card">
    <label>{w[3]}<select className="input" value={cheap?"lowest":store} onChange={e=>{setCheap(e.target.value==="lowest");choose(e.target.value==="lowest"?"":e.target.value)}}>
     <option value="">{w[4]}</option><option value="lowest">{c[0]}</option>
     {store&&!stores.some(s=>s.host===store)&&<option value={store}>{store} · 0/{rows.length}</option>}
     {stores.map(s=><option key={s.host} value={s.host}>{s.host} · {s.matched}/{rows.length} · {formatMad(s.total,locale)}</option>)}
    </select></label>
    <label className="trade-check"><input type="checkbox" checked={stock} onChange={e=>filter(e.target.checked)}/>{w[5]}</label>
    <div className="trade-total"><span>{w[6]}</span><strong>{result.matched?formatMad(result.total,locale):"—"}</strong>
    <p>{result.matched}/{rows.length} {w[7]} · {result.stocked} {w[8]} · {result.shops} {w[9]}</p></div>
    <p>{w[25]}</p>
    {result.lines.map(({row,offer})=><div className="trade-row" key={row.category}>
     <img src={"/parts/"+row.product.id+".webp"} alt="" width={50} height={50}/>
     <div><Link href={"/catalog/"+row.product.slug}>{row.product.name}</Link>
      <small>{t("builder.condition."+row.condition)} · {offer?(offer.stock==="InStock"?w[12]:offer.stock==="Order"?w[13]:w[11]):w[10]}</small></div>
     {offer&&<OfferLink url={offer.url} title={offer.title}><strong>{formatMad(offer.price,locale)}</strong><small>{domain(offer.url)} ↗ · {offer.liveAt?c[10]+" "+new Date(offer.liveAt).toLocaleTimeString(locale):c[11]}</small></OfferLink>}
    </div>)}
    <p>{w[27]}</p>
   </section>
   <section id="quote" className="trade-card trade-quote">
    <MessageCircle size={23}/><h2>{w[14]}</h2>
    <label>{w[16]}<select className="input" value={recipient} onChange={e=>setRecipient(e.target.value)}>
     <option value="buildmypc">{w[17]}</option>
     {Object.keys(contacts).map(host=><option key={host} value={host}>{host}</option>)}
    </select></label>
    {recipient!=="buildmypc"&&<p>{w[26]}</p>}
    <label className="trade-check"><input type="checkbox" checked={assembly} onChange={e=>setAssembly(e.target.checked)}/>{w[15]}</label>
    <select className="input" aria-label={w[14]} value={service} onChange={e=>pick(Number(e.target.value))}>{c.slice(3,6).map((v,i)=><option key={i} value={i}>{v}</option>)}</select>
    <label>{c[6]}<input className="input" value={notes} maxLength={240} onChange={e=>note(e.target.value)}/></label>
    <label className="trade-check"><input type="checkbox" checked={include} onChange={e=>attach(e.target.checked)}/>{c[7]}</label>
    <details><summary>{w[18]}</summary><p className="trade-message">{message}</p></details>
    <a className="btn btn-primary" href={wa(contacts[recipient]??owner.phone,message)} target="_blank" rel="noopener noreferrer"
     onClick={()=>record(assembly?"assembly":"quote",recipient,ref)}>{w[19]} <ArrowUpRight size={18}/></a>
    <p>{w[20]}</p><small>{ref}</small>
   </section>
  </div>
 </div>
}
