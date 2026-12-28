"use client";
import {useEffect,useState} from "react";
import {quoteKey,useQuoteReference} from "@/lib/quote-reference";
import Link from "next/link";
import {ArrowLeft,ArrowUpRight,MessageCircle} from "lucide-react";
import {useBuildStore} from "@/lib/store";
import {useLive} from "@/lib/live-prices";
import {formatMad,useI18n} from "@/lib/i18n";
import {makePartsList,progressFor} from "@/lib/build-view";
import {analyzeCompatibility} from "@/lib/compatibility";
import {computePricing,resolveParts} from "@/lib/pricing";
import {domain,contacts,owner,plan,record,storeChoices,wa} from "@/lib/commerce";
import {cities,listIdentity} from "@/lib/morocco";
import {Replies} from "./replies";
import {OfferLink} from "./offer-link";

const words={
 en:["Back to builder","Shop your build","Start by choosing your parts","Compare shops","All shops · Stock first, then price","Only confirmed in stock","Estimated subtotal","parts priced","in stock","shops","Unavailable here","Check stock","In stock","On order","Request a quote","Ask about assembly and testing","Recipient","BuildMyPC · Buying help","Preview message or add delivery city","Continue to WhatsApp","You choose whether to send. A quote is free to request. Ask the seller to confirm stock, warranty and delivery before paying.","Some required parts are missing.","Resolve compatibility errors before buying.","Hello, could you quote these PC parts? Please confirm the exact models, stock, warranty and delivery fees.","Please include assembly and testing as separate costs.","Prices exclude delivery and assembly. Personal price edits are excluded. Shop matches may differ from the exact edition shown.","This will ask about the full list, including missing items. The shop may only carry some parts.","Shop listings are independent. No paid placement.","Help me choose","Please check the compatibility of these parts."],
 fr:["Retour au configurateur","Acheter les pièces","Commencez par choisir vos pièces","Comparer les boutiques","Toutes · Disponibilité puis prix","En stock confirmé uniquement","Sous-total estimé","pièces chiffrées","en stock","boutiques","Indisponible ici","Stock à vérifier","En stock","Sur commande","Demander un devis","Demander le montage et les tests","Destinataire","BuildMyPC · Aide à l’achat","Voir le message ou ajouter une ville","Continuer sur WhatsApp","Vous décidez de l’envoi. La demande de devis est gratuite. Vérifiez le stock, la garantie et la livraison avant de payer.","Il manque des pièces essentielles.","Corrigez les incompatibilités avant l’achat.","Bonjour, puis-je avoir un devis pour ces pièces ? Merci de confirmer les références, le stock, la garantie et les frais de livraison.","Merci de chiffrer le montage et les tests séparément.","Hors livraison, montage et prix personnalisés. Les versions proposées peuvent différer du modèle affiché.","La demande porte sur la liste complète. Certaines pièces peuvent manquer chez ce vendeur.","Boutiques indépendantes. Aucun placement payant.","Aidez-moi à choisir","Merci de vérifier la compatibilité des pièces."],
 ar:["العودة إلى التجميع","شراء قطع تجميعتك","ابدأ باختيار القطع","مقارنة المتاجر","كل المتاجر · التوفر ثم السعر","المتوفر المؤكد فقط","المجموع التقديري","قطع مسعّرة","متوفرة","متاجر","غير متاح هنا","تحقق من المخزون","متوفر","حسب الطلب","طلب عرض سعر","طلب التركيب والاختبار","المستلم","BuildMyPC · مساعدة في الشراء","معاينة الرسالة أو إضافة مدينة التوصيل","المتابعة إلى واتساب","أنت تختار إرسال الرسالة. طلب العرض مجاني. تأكد من التوفر والضمان والتوصيل قبل الدفع.","بعض القطع الأساسية ناقصة.","عالج مشاكل التوافق قبل الشراء.","السلام عليكم، أريد عرض سعر لهذه القطع مع تأكيد الموديلات والتوفر والضمان وتكلفة التوصيل.","يرجى تحديد تكلفة التركيب والاختبار بشكل منفصل.","لا يشمل المجموع التوصيل والتركيب أو أسعارك المخصصة. قد تختلف النسخة المعروضة لدى المتجر.","سيشمل الطلب جميع القطع وقد لا تتوفر كلها عند هذا البائع.","المتاجر مستقلة ولا تدفع مقابل الترتيب.","ساعدني في الاختيار","يرجى التحقق من توافق القطع."]
};
export function Shopping(){
 const {locale,t,language,d}=useI18n(),w=[...words[locale]];
 if(d){w[1]="شري القطع ديالك";w[3]="قارن المحلات";w[14]="طلب الثمن";w[18]="شوف وعدّل الرسالة";w[19]="كمّل فواتساب";w[23]="السلام عليكم، بغيت الثمن ديال هاد القطع. واش متوفرين؟ وفاش كيسالي الضمان؟";w[24]="عافاكم زيدو ليا ثمن التركيب والتجربة بوحدو.";w[29]="عافاكم تأكدو ليا من التوافق."}
 const c={
 en:["Pick up in store","Delivery","Allow equivalent alternatives in a separate offer","Share budget","Include warranty, delivery cost and offer expiry.","Optional reply email","I agree to share my email with","Print / save PDF","Quote request · no order placed","Remember this shop and city on this device","Remove saved preferences","Email omitted until you agree.","Order estimate excludes delivery. Add a full seller reply below."],
 fr:["Retrait en boutique","Livraison","Accepter des alternatives dans un devis séparé","Partager le budget","Précisez la garantie, le transport et la validité.","E-mail facultatif","J’accepte de partager mon e-mail avec","Imprimer / PDF","Demande de devis · aucune commande","Mémoriser la boutique et la ville sur cet appareil","Effacer les préférences","E-mail exclu sans votre accord.","Hors livraison. Ajoutez le devis complet du vendeur ci-dessous."],
 ar:["استلام من المتجر","توصيل","السماح ببدائل مكافئة في عرض مستقل","مشاركة الميزانية","يرجى ذكر الضمان ورسوم التوصيل وصلاحية العرض.","البريد الإلكتروني اختياري","أوافق على مشاركة بريدي مع","طباعة أو حفظ PDF","طلب عرض سعر فقط","تذكر المتجر والمدينة على هذا الجهاز","مسح التفضيلات","لن يضاف البريد بدون موافقتك.","التقدير لا يشمل التوصيل. أدخل عرض المتجر الكامل أدناه."],
 ary:["ناخدو من المحل","التوصيل","ممكن تقترحو بدائل فطلب آخر","شارك الميزانية","عافاكم وضحو الضمان وثمن التوصيل وفوقاش كيسالي العرض.","الإيميل اختياري","موافق نشارك الإيميل ديالي مع","طبع ولا حفظ PDF","طلب ديال الثمن فقط","تفكر المحل والمدينة فهاد الجهاز","مسح الاختيارات","الإيميل ما كيتصيفطش بلا موافقتك.","الثمن بلا توصيل. دخل الجواب الكامل ديال المحل لتحت."]
 }[language];
 const build=useBuildStore(s=>s.current),ready=useBuildStore(s=>s.hasHydrated);
 const offers=useLive(s=>s.offers);
 const [store,choose]=useState(""),[stock,filter]=useState(false),[assembly,setAssembly]=useState(false);
 const [recipient,setRecipient]=useState("buildmypc");
 const [priceFirst,setPriceFirst]=useState(false);
 const [city,setCity]=useState(""),[pickup,collect]=useState(false),[alternatives,allow]=useState(false);
 const [budget,setBudget]=useState(""),[email,contact]=useState(""),[consent,agree]=useState("");
 const [remember,remembered]=useState(false);
 const pref="buildmypc.market.preference";
 useEffect(()=>{try{
   const p=JSON.parse(localStorage.getItem(pref)||"null");
   if(typeof p?.city==="string"&&typeof p?.store==="string"&&(!p.store||Object.values(offers).flat().some(o=>domain(o.url)===p.store))){
    setCity(p.city.slice(0,60));choose(p.store);remembered(true);
    if(Object.hasOwn(contacts,p.store))setRecipient(p.store);
   }
 }catch{}},[]);
 const validEmail=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
 const share=consent===recipient&&validEmail;
 const [copied,setCopied]=useState("");
 const overrides=useBuildStore(s=>s.priceOverrides);
 const rows=makePartsList(build.components);
 const ref=useQuoteReference(ready&&rows.length?quoteKey(build.id,rows,recipient+(pickup?".pickup":"")+(alternatives?".alt":""),assembly):"");
 const hint={
  en:["Lowest listed price · check stock","Selected parts estimate","Partial subtotal","Parts without an offer","Show all available offers","Delivery city (optional)","Copy message","Copied","Compare prices","Please include this reference in your reply.","Choose","Copy the preview manually"],
  fr:["Prix le plus bas · stock à vérifier","Estimation des pièces choisies","Sous-total partiel","Pièces sans offre","Voir toutes les offres disponibles","Ville de livraison (facultatif)","Copier le message","Copié","Comparer les prix","Merci de conserver cette référence dans votre réponse.","Choisir","Copiez le texte de l’aperçu"],
  ar:["أقل سعر معروض · تأكد من المخزون","تقدير تكلفة القطع المختارة","مجموع جزئي","قطع بدون عرض","عرض كل العروض المتاحة","مدينة التوصيل (اختياري)","نسخ الرسالة","تم النسخ","قارن الأسعار","يرجى ذكر هذا المرجع في الرد.","اختر","انسخ نص المعاينة يدوياً"]
 }[locale];
 if(!ready)return <div className="container-page py-8" aria-busy="true">…</div>;
 if(!rows.length)return <div className="container-page trade"><h1>{w[2]}</h1><Link className="btn btn-primary" href="/smart-build">{w[28]} →</Link></div>;
 const stores=storeChoices(rows,offers,stock);
 const result=plan(rows,offers,store,stock,priceFirst);
 const estimate=computePricing(build.components,build.mode,overrides,build.budget);
 const missing=progressFor(build).next;
 const target=recipient==="buildmypc"?null:plan(rows,offers,recipient,stock);
 const selectShop=(value:string)=>{
   agree("");setPriceFirst(value==="lowest");
   const host=value==="lowest"?"":value;
   choose(host);
   setRecipient(Object.hasOwn(contacts,host)?host:"buildmypc");
 };
 const incompatible=analyzeCompatibility(resolveParts(build.components)).status==="incompatible";
 const warning=incompatible?w[22]:missing?hint[10]+" · "+t("category."+missing):"";
 const message=[pickup?w[23].replace(" and delivery fees","").replace(" et les frais de livraison","").replace(" وتكلفة التوصيل",""):w[23],pickup?c[0]:c[1],...(budget&&Number(budget)>0&&Number(budget)<=1000000?[c[3]+" · "+formatMad(Number(budget),locale)]:[]),...(store&&recipient==="buildmypc"?[{en:"Preferred shop",fr:"Boutique souhaitée",ar:"المتجر المفضل"}[locale]+" · "+store]:[]),...(city.trim()?[city.trim()]:[]),"",...rows.map(({product,condition})=>"• "+product.name+" ("+t("builder.condition."+condition)+")"),"",w[29],...(assembly?[w[24]]:[]),...(alternatives?[c[2]]:[]),...(pickup?[]:[c[4]]),...(share?[email]:[]),hint[9],"BuildMyPC.ma · "+ref].join("\n");
 return <div className="container-page trade">
  <Link className="trade-back" href="/builder"><ArrowLeft size={16}/>{w[0]}</Link>
  <h1>{w[1]}</h1>
  <div className="quote-paper"><h2>BuildMyPC.ma · {c[8]}</h2><p>{recipient} · {ref} · {new Date().toLocaleDateString(locale)}</p><p className="trade-message">{message}</p></div>
  {warning&&<Link className="trade-warning" href={missing&&!incompatible?"/builder?category="+missing:"/builder"}>{warning} →</Link>}
  {estimate.knownPrices===rows.length&&<p>{hint[1]} · <strong>{formatMad(estimate.total,locale)}</strong>
   <a className="trade-back ms-2 min-[851px]:!hidden" href="#compare">{hint[8]} ↓</a></p>}
  <div className="trade-grid">
   <section id="compare" className="trade-card scroll-mt-24 no-print">
    <label>{w[3]}<select className="input" value={priceFirst?"lowest":store} onChange={e=>selectShop(e.target.value)}>
     <option value="">{w[4]}</option><option value="lowest">{hint[0]}</option>
     {store&&!stores.some(s=>s.host===store)&&<option value={store}>{store} · 0/{rows.length}</option>}
     {stores.map(s=><option key={s.host} value={s.host}>{s.host} · {s.matched}/{rows.length} · {formatMad(s.total,locale)}</option>)}
    </select></label>
    <label className="trade-check"><input type="checkbox" checked={stock} onChange={e=>filter(e.target.checked)}/>{w[5]}</label>
    <div className="trade-total" aria-live="polite"><span>{result.matched<rows.length?hint[2]:w[6]}</span><strong>{result.matched?formatMad(result.total,locale):"—"}</strong>
    <p>{result.matched}/{rows.length} {w[7]} · {result.stocked} {w[8]} · {result.shops} {result.shops===1?{en:"shop",fr:"boutique",ar:"متجر"}[locale]:w[9]}</p>
    {result.matched<rows.length&&<p>{hint[3]} · {rows.length-result.matched}</p>}
    {!result.matched&&(stock||store)&&<button type="button" className="trade-back" onClick={()=>{filter(false);selectShop("")}}>{hint[4]} →</button>}</div>
    <p>{w[25]}</p>
    {result.lines.map(({row,offer})=><div className="trade-row" key={row.category}>
     <img src={"/parts/"+row.product.id+".webp"} alt="" width={50} height={50}/>
     <div><Link href={"/catalog/"+row.product.slug}>{row.product.name}</Link>
      <small>{t("builder.condition."+row.condition)} · {offer?(offer.stock==="InStock"?w[12]:offer.stock==="Order"?w[13]:w[11]):w[10]}</small></div>
     {offer&&<OfferLink url={offer.url} title={offer.title}><strong>{formatMad(offer.price,locale)}</strong><small>{domain(offer.url)} ↗</small></OfferLink>}
    </div>)}
    <p>{w[27]}</p>
   </section>
   <section className="trade-card trade-quote">
    <MessageCircle size={23}/><h2>{w[14]}</h2>
    <label>{w[16]}<select className="input" value={recipient} onChange={e=>{agree("");setRecipient(e.target.value)}}>
     <option value="buildmypc">{w[17]}</option>
     {Object.keys(contacts).map(host=><option key={host} value={host}>{host}</option>)}
    </select></label>
    {target&&<p aria-live="polite">{target.matched}/{rows.length} {w[7]} · {w[26]}</p>}
    <label className="trade-check"><input type="checkbox" checked={assembly} onChange={e=>setAssembly(e.target.checked)}/>{w[15]}</label>
    <details className="no-print"><summary>{w[18]}</summary>
     <label>{hint[5]}<input className="input" list="ma-cities" value={city} maxLength={60} onChange={e=>setCity(e.target.value)}/></label>
     <datalist id="ma-cities">{cities.map(name=><option key={name} value={name}/>)}</datalist>
     <button className="trade-back" onClick={()=>{try{if(remember)localStorage.removeItem(pref);else localStorage.setItem(pref,JSON.stringify({city,store}));remembered(!remember)}catch{alert({en:"Storage unavailable",fr:"Stockage indisponible",ar:"التخزين غير متاح"}[locale])}}}>{c[remember?10:9]}</button>
     <label>{c[3]} (MAD)<input className="input" type="number" min={1} max={1000000} value={budget} placeholder={build.budget?String(build.budget):"—"} onChange={e=>setBudget(e.target.value)}/></label>
     <label className="trade-check"><input type="checkbox" checked={pickup} onChange={e=>collect(e.target.checked)}/>{c[0]}</label>
     <label className="trade-check"><input type="checkbox" checked={alternatives} onChange={e=>allow(e.target.checked)}/>{c[2]}</label>
     <label>{c[5]}<input className="input" type="email" maxLength={120} value={email} onChange={e=>{agree("");contact(e.target.value)}}/></label>
     {email&&<><label className="trade-check"><input type="checkbox" disabled={!validEmail} checked={share} onChange={e=>agree(e.target.checked?recipient:"")}/>{c[6]} {recipient}</label>{!share&&<small>{c[11]}</small>}</>}
     <p className="trade-message">{message}</p>
     <button type="button" className="trade-back" disabled={!ref} onClick={async()=>{
       try{await navigator.clipboard.writeText(message);setCopied(message)}
       catch{setCopied("manual")}
     }}>{copied===message?hint[7]:copied==="manual"?hint[11]:hint[6]}</button>
    </details>
    <a className="btn btn-primary" href={ref?wa(contacts[recipient]??owner.phone,message):undefined} aria-disabled={!ref} target="_blank" rel="noopener noreferrer"
     onClick={()=>record(assembly?"assembly":"quote",recipient)}>{w[19]} <ArrowUpRight size={18}/></a>
    <p>{w[20]}</p><small dir="ltr">{ref}</small>
    <p>{c[12]}</p>
    <Replies key={listIdentity(rows)} identity={listIdentity(rows)} reference={ref} city={city} pickup={pickup} shop={recipient==="buildmypc"?store:recipient} budget={build.budget}/>
    <button className="btn btn-secondary no-print" onClick={()=>window.print()}>{c[7]}</button>
   </section>
  </div>
 </div>
}
