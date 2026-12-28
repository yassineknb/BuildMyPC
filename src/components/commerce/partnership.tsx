"use client";
import {useState,useEffect} from "react";
import Link from "next/link";
import {Store,ArrowUpRight} from "lucide-react";
import {useMounted} from "@/lib/use-mounted";
import {agreements,owner,record,wa} from "@/lib/commerce";
import {useI18n} from "@/lib/i18n";

export function Partnership(){
 const {locale}=useI18n();
 const ready=useMounted();
 const [interest,setInterest]=useState("");
 const [name,setName]=useState(""),[city,setCity]=useState("");
 const c={
 en:["For retailers and PC builders","Sell to people planning a PC in Morocco","Talk to us about your catalog, assembly service or a referral trial. We agree on terms together before any fees apply.","Your store or workshop","City","Hello BuildMyPC, I’d like to discuss a partnership.","Discuss on WhatsApp","Email us","Share your catalog","Send public product links or a stock feed with prices in MAD, condition and availability.","Quote a complete build","Respond with itemized prices, delivery, assembly and warranty. You manage payment and fulfillment.","Measure confirmed sales","Use the BM reference to reconcile completed orders. We keep shop rankings independent of payment.","These fields are optional. You review and send the message in WhatsApp or your email app."],
 fr:["Boutiques et ateliers","Rencontrez les acheteurs de PC au Maroc","Proposez votre catalogue, votre service de montage ou un essai de parrainage. Nous convenons des conditions avant toute facturation.","Boutique ou atelier","Ville","Bonjour BuildMyPC, je souhaite discuter d’un partenariat.","Contacter sur WhatsApp","Écrire par e-mail","Partagez votre catalogue","Envoyez les liens publics ou un flux avec les prix en MAD, l’état et le stock.","Proposez un devis complet","Détaillez les prix, la livraison, le montage et la garantie. Vous gérez le paiement et la livraison.","Suivez les ventes confirmées","Rapprochez les commandes livrées grâce à la référence BM. Le classement reste indépendant des paiements.","Champs facultatifs. Vérifiez puis envoyez le message dans WhatsApp ou votre messagerie."],
 ar:["للمتاجر وورش التركيب","تواصل مع مشتري الحواسيب في المغرب","ناقش معنا عرض منتجاتك أو خدمات التركيب أو تجربة الإحالات. نتفق على الشروط قبل فرض أي رسوم.","المتجر أو الورشة","المدينة","السلام عليكم BuildMyPC، أرغب في مناقشة شراكة.","تواصل عبر واتساب","راسلنا بالبريد","شارك كتالوجك","أرسل روابط المنتجات العامة أو بيانات الأسعار بالدرهم والحالة والمخزون.","قدم عرض سعر كامل","حدد تكلفة القطع والتوصيل والتركيب والضمان. تتولى أنت الدفع والتسليم.","تتبع المبيعات المؤكدة","استخدم مرجع BM لمراجعة الطلبات المكتملة. لا يؤثر الدفع في ترتيب المتاجر.","الحقول اختيارية. راجع الرسالة وأرسلها في واتساب أو تطبيق البريد."]
 }[locale];
 const topics={
   en:["Partnership (optional)","30-day trial · fee per confirmed sale","PC assembly and testing","Share prices and availability"],
   fr:["Partenariat (facultatif)","Essai de 30 jours · commission par vente confirmée","Montage et tests","Partager les prix et les stocks"],
   ar:["نوع الشراكة (اختياري)","تجربة 30 يوماً بعمولة عن كل عملية بيع مؤكدة","تركيب الحاسوب واختباره","مشاركة الأسعار والمخزون"]
 }[locale];
 const body=[c[5],name.trim(),city.trim(),interest?topics[Number(interest)]:""].filter(Boolean).join("\n");
 return <div className="container-page trade">
 <strong className="trade-back"><Store size={20}/>{c[0]}</strong>
 <h1>{c[1]}</h1><p>{c[2]}</p>
 <div className="trade-grid">
  <section className="trade-card">{[8,10,12].map((i,k)=><div key={i} className="trade-step"><b>0{k+1}</b><div><h2>{c[i]}</h2><p>{c[i+1]}</p></div></div>)}</section>
  <section className="trade-card">
   <label>{c[3]}<input disabled={!ready} className="input" maxLength={80} value={name} onChange={e=>setName(e.target.value)}/></label>
   <label>{c[4]}<input disabled={!ready} className="input" maxLength={50} value={city} onChange={e=>setCity(e.target.value)}/></label>
   <label>{topics[0]}<select className="input" disabled={!ready} value={interest} onChange={e=>setInterest(e.target.value)}>
     <option value="">—</option>{topics.slice(1).map((item,i)=><option value={i+1} key={i}>{item}</option>)}
   </select></label>
   <p>{c[14]}</p>
   <a href={wa(owner.phone,body)} className="btn btn-primary" target="_blank" rel="noopener noreferrer" onClick={()=>record("partner","buildmypc")}>{c[6]} <ArrowUpRight size={18}/></a>
   <a className="btn btn-secondary" href={"mailto:"+owner.email+"?subject=BuildMyPC%20Maroc&body="+encodeURIComponent(body)} onClick={()=>record("partner","buildmypc")}>{c[7]}</a>
   <small dir="ltr">{owner.email} · +212 774 354 195</small>
  </section>
 </div></div>
}

export function Privacy(){
 const [enabled,toggle]=useState(false),[available,can]=useState(true);
 useEffect(()=>{try{toggle(localStorage.getItem("buildmypc.tracking")==="yes")}catch{can(false)}},[]);
 const {locale}=useI18n();
 const c={
 en:["Privacy & buying terms","BuildMyPC is a comparison and planning tool. Shops handle orders, payments, shipping, returns and warranties. Check the exact part, compatibility and final price with the seller.","This browser stores builds, settings, price history and alerts. Clear this site’s browser data to remove them. Shared build links include the build name, budget, use and selected parts. Anyone with the link can read them.","Opening WhatsApp or email passes the draft to that service. Review it before sending. Only include information you wish to share. Never send passwords or card details.","Seller links use referral tags. Our app logs action type and destination shop to measure interest. It sends no build contents or contact details in these events and skips them when Do Not Track or Global Privacy Control is enabled. The hosting provider may process standard request logs.","Listings are independent. No referral commissions are currently active. For questions or to request removal of correspondence, contact us."],
 fr:["Confidentialité et conditions","BuildMyPC aide à comparer les composants. Les vendeurs gèrent les commandes, paiements, livraisons, retours et garanties. Vérifiez la référence, la compatibilité et le prix final auprès du vendeur.","Ce navigateur conserve configurations, réglages, historiques et alertes. Effacez les données du site pour les supprimer. Un lien partagé révèle le nom, le budget, l’usage et les pièces à toute personne qui le possède.","Ouvrir WhatsApp ou votre messagerie transmet le brouillon à ce service. Relisez-le avant envoi. Évitez les données bancaires et mots de passe.","Les liens marchands ont des paramètres de suivi. Notre journal contient l’action et la destination sans coordonnées ni configuration. Les signaux Do Not Track et Global Privacy Control désactivent ces événements. L’hébergeur peut conserver des journaux techniques.","Le classement est indépendant. Aucune commission active. Contactez-nous pour toute question ou suppression de correspondance."],
 ar:["الخصوصية وشروط الشراء","يساعد الموقع على مقارنة المكونات. يتولى البائع الطلب والدفع والتوصيل والإرجاع والضمان. تحقق من الموديل والتوافق والسعر النهائي مع البائع.","يحفظ المتصفح التجميعات والإعدادات وسجل الأسعار والتنبيهات. امسح بيانات الموقع لحذفها. من يملك رابط المشاركة يرى اسم التجميعة والميزانية والاستخدام والقطع.","عند فتح واتساب أو البريد يتم نقل المسودة إلى تلك الخدمة. راجعها قبل الإرسال ولا تضع بيانات البطاقة أو كلمات المرور.","تحتوي روابط البائعين على وسوم إحالة. نسجل نوع الإجراء والمتجر فقط دون بيانات الاتصال أو التجميعة. نعطل هذه الأحداث عند تفعيل Do Not Track أو Global Privacy Control. قد يحتفظ المضيف بسجلات تقنية.","الترتيب مستقل ولا توجد عمولات مفعلة حالياً. تواصل معنا للاستفسارات أو لحذف المراسلات."]
 }[locale];
 if(Object.keys(agreements).length)c[5]={
   en:"We may receive a commission on purchases through labeled affiliate links. It does not affect ranking. Contact us with any questions.",
   fr:"Nous pouvons toucher une commission sur les liens affiliés signalés. Le classement reste indépendant. Contactez-nous pour toute question.",
   ar:"قد نحصل على عمولة عبر روابط الإحالة المعلنة دون تأثير على الترتيب. تواصل معنا لأي سؤال."
 }[locale];
 return <div className="container-page trade"><h1>{c[0]}</h1><section className="trade-card">
 <label className="trade-check"><input type="checkbox" disabled={!available} checked={enabled} onChange={e=>{try{localStorage.setItem("buildmypc.tracking",e.target.checked?"yes":"no");toggle(e.target.checked)}catch{can(false)}}}/>{{en:"Allow anonymous referral action counts on this device",fr:"Autoriser le comptage des actions de parrainage sur cet appareil",ar:"السماح بعدّ إجراءات الإحالة على هذا الجهاز"}[locale]}</label>
 <p>{{en:"Store replies and selling preferences stay on this device. Optional email is included only with your approval for the selected recipient. WhatsApp may reveal your phone number when you send a message.",fr:"Devis et préférences restent sur cet appareil. L’e-mail exige votre accord pour chaque destinataire. WhatsApp peut révéler votre numéro lors de l’envoi.",ar:"تبقى العروض والتفضيلات على جهازك. لا يضاف بريدك دون موافقتك لكل مستلم. قد يظهر رقم هاتفك عند إرسال رسالة واتساب."}[locale]}</p>
 {c.slice(1).map(p=><p key={p}>{p}</p>)}<a className="trade-back" href={"mailto:"+owner.email}>{owner.email}</a><Link href="/">BuildMyPC.ma →</Link></section></div>
}
