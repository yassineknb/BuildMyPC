"use client";
import {useState} from "react";
import Link from "next/link";
import {Store,ArrowUpRight} from "lucide-react";
import {owner,record,wa} from "@/lib/commerce";
import {useI18n} from "@/lib/i18n";
import {useMounted} from "@/lib/use-mounted";

export function Partnership({online=false}:{online?:boolean}){
 const ready=useMounted();
 const {locale}=useI18n();
 const [name,setName]=useState(""),[city,setCity]=useState("");
 const c={
 en:["For retailers and PC builders","Sell to people planning a PC in Morocco","Talk to us about your catalog, assembly service or a referral trial. We agree on terms together before any fees apply.","Your store or workshop","City","Hello BuildMyPC, I’d like to discuss a partnership.","Discuss on WhatsApp","Email us","Share your catalog","Send public product links or a stock feed with prices in MAD, condition and availability.","Quote a complete build","Respond with itemized prices, delivery, assembly and warranty. You manage payment and fulfillment.","Measure confirmed sales","Use the BM reference to reconcile completed orders. We keep shop rankings independent of payment.","These fields are optional. You review and send the message in WhatsApp or your email app."],
 fr:["Boutiques et ateliers","Rencontrez les acheteurs de PC au Maroc","Proposez votre catalogue, votre service de montage ou un essai de parrainage. Nous convenons des conditions avant toute facturation.","Boutique ou atelier","Ville","Bonjour BuildMyPC, je souhaite discuter d’un partenariat.","Contacter sur WhatsApp","Écrire par e-mail","Partagez votre catalogue","Envoyez les liens publics ou un flux avec les prix en MAD, l’état et le stock.","Proposez un devis complet","Détaillez les prix, la livraison, le montage et la garantie. Vous gérez le paiement et la livraison.","Suivez les ventes confirmées","Rapprochez les commandes livrées grâce à la référence BM. Le classement reste indépendant des paiements.","Champs facultatifs. Vérifiez puis envoyez le message dans WhatsApp ou votre messagerie."],
 ar:["للمتاجر وورش التركيب","تواصل مع مشتري الحواسيب في المغرب","ناقش معنا عرض منتجاتك أو خدمات التركيب أو تجربة الإحالات. نتفق على الشروط قبل فرض أي رسوم.","المتجر أو الورشة","المدينة","السلام عليكم BuildMyPC، أرغب في مناقشة شراكة.","تواصل عبر واتساب","راسلنا بالبريد","شارك كتالوجك","أرسل روابط المنتجات العامة أو بيانات الأسعار بالدرهم والحالة والمخزون.","قدم عرض سعر كامل","حدد تكلفة القطع والتوصيل والتركيب والضمان. تتولى أنت الدفع والتسليم.","تتبع المبيعات المؤكدة","استخدم مرجع BM لمراجعة الطلبات المكتملة. لا يؤثر الدفع في ترتيب المتاجر.","الحقول اختيارية. راجع الرسالة وأرسلها في واتساب أو تطبيق البريد."]
 }[locale];
 const [result,status]=useState(0);
 const q={
 en:["Contact person","Email","WhatsApp","Website","Partnership interest","Product categories","I agree to be contacted about this request. The details above will be stored to process it.","Submit inquiry","Received. We’ll review your request.","Could not submit. Check the fields or use email.","Apply online"],
 fr:["Contact","E-mail","WhatsApp","Site web","Partenariat souhaité","Catégories","J’accepte le stockage de ces informations et une réponse à ma demande.","Envoyer","Demande reçue.","Vérifiez les champs ou utilisez l’e-mail.","Candidature en ligne"],
 ar:["المسؤول","البريد","واتساب","الموقع","نوع الشراكة","فئات المنتجات","أوافق على حفظ هذه البيانات للرد على طلبي.","إرسال الطلب","تم استلام الطلب.","تحقق من البيانات أو استخدم البريد.","طلب شراكة"]
 }[locale];
 const body=[c[5],name.trim(),city.trim()].filter(Boolean).join("\n");
 return <div className="container-page trade">
 <strong className="trade-back"><Store size={20}/>{c[0]}</strong>
 <h1>{c[1]}</h1><p>{c[2]}</p>
 <div className="trade-grid">
  <section className="trade-card">{[8,10,12].map((i,k)=><div key={i} className="trade-step"><b>0{k+1}</b><div><h2>{c[i]}</h2><p>{c[i+1]}</p></div></div>)}</section>
  <section className="trade-card">
   <label>{c[3]}<input disabled={!ready} className="input" maxLength={80} value={name} onChange={e=>setName(e.target.value)}/></label>
   <label>{c[4]}<input disabled={!ready} className="input" maxLength={50} value={city} onChange={e=>setCity(e.target.value)}/></label>
   {online&&<details><summary className="cursor-pointer">{q[10]}</summary>
   <form className="grid gap-3 mt-3" onSubmit={async e=>{
     e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));status(1);
     try{const res=await fetch("/api/partners",{method:"POST",headers:{"Content-Type":"application/json"},referrerPolicy:"origin",body:JSON.stringify({...v,store:name,city,consent:v.consent==="on"})});status(res.ok?2:3)}catch{status(3)}
   }}>
   {["contact","email","phone","site","interest","categories"].map((key,i)=><label key={key}>{q[i]}<input name={key} type={["text","email","tel","url"][i]||"text"} placeholder={key==="site"?"https://…":undefined} required maxLength={150} className="input"/></label>)}
   <input hidden name="fax" autoComplete="off"/>
   <label className="trade-check"><input type="checkbox" name="consent" required/>{q[6]}</label>
   <Link href="/privacy">{c[0]} · {tPrivacy(locale)} ↗</Link>
   <button className="btn btn-primary" disabled={!name.trim()||!city.trim()||result===1||result===2}>{q[7]}</button>
   <p role="status">{result===2?q[8]:result===3?q[9]:!name.trim()||!city.trim()?c[3]+" + "+c[4]:""}</p></form></details>}
   <p>{c[14]}</p>
   <a href={wa(owner.phone,body)} className="btn btn-primary" target="_blank" rel="noopener noreferrer" onClick={()=>record("partner","buildmypc")}>{c[6]} <ArrowUpRight size={18}/></a>
   <a className="btn btn-secondary" href={"mailto:"+owner.email+"?subject=BuildMyPC%20Maroc&body="+encodeURIComponent(body)} onClick={()=>record("partner","buildmypc")}>{c[7]}</a>
   <small dir="ltr">{owner.email} · +212 774 354 195</small>
  </section>
 </div></div>
}

function tPrivacy(locale:"en"|"ar"|"fr"){return {en:"Privacy",fr:"Confidentialité",ar:"الخصوصية"}[locale]}
export function Privacy(){
 const {locale}=useI18n();
 const c={
 en:["Privacy & buying terms","BuildMyPC is a comparison and planning tool. Shops handle orders, payments, shipping, returns and warranties. Check the exact part, compatibility and final price with the seller.","This browser stores builds, settings, price history and alerts. Clear this site’s browser data to remove them. Shared build links include the build name, budget, use and selected parts. Anyone with the link can read them.","Opening WhatsApp or email passes the draft to that service. Review it before sending. Only include information you wish to share. Never send passwords or card details.","Seller links use referral tags. Our app logs action type and destination shop to measure interest. It sends no build contents or contact details in these events and skips them when Do Not Track or Global Privacy Control is enabled. The hosting provider may process standard request logs.","Listings are independent. No referral commissions are currently active. For questions or to request removal of correspondence, contact us."],
 fr:["Confidentialité et conditions","BuildMyPC aide à comparer les composants. Les vendeurs gèrent les commandes, paiements, livraisons, retours et garanties. Vérifiez la référence, la compatibilité et le prix final auprès du vendeur.","Ce navigateur conserve configurations, réglages, historiques et alertes. Effacez les données du site pour les supprimer. Un lien partagé révèle le nom, le budget, l’usage et les pièces à toute personne qui le possède.","Ouvrir WhatsApp ou votre messagerie transmet le brouillon à ce service. Relisez-le avant envoi. Évitez les données bancaires et mots de passe.","Les liens marchands ont des paramètres de suivi. Notre journal contient l’action et la destination sans coordonnées ni configuration. Les signaux Do Not Track et Global Privacy Control désactivent ces événements. L’hébergeur peut conserver des journaux techniques.","Le classement est indépendant. Aucune commission active. Contactez-nous pour toute question ou suppression de correspondance."],
 ar:["الخصوصية وشروط الشراء","يساعد الموقع على مقارنة المكونات. يتولى البائع الطلب والدفع والتوصيل والإرجاع والضمان. تحقق من الموديل والتوافق والسعر النهائي مع البائع.","يحفظ المتصفح التجميعات والإعدادات وسجل الأسعار والتنبيهات. امسح بيانات الموقع لحذفها. من يملك رابط المشاركة يرى اسم التجميعة والميزانية والاستخدام والقطع.","عند فتح واتساب أو البريد يتم نقل المسودة إلى تلك الخدمة. راجعها قبل الإرسال ولا تضع بيانات البطاقة أو كلمات المرور.","تحتوي روابط البائعين على وسوم إحالة. نسجل نوع الإجراء والمتجر فقط دون بيانات الاتصال أو التجميعة. نعطل هذه الأحداث عند تفعيل Do Not Track أو Global Privacy Control. قد يحتفظ المضيف بسجلات تقنية.","الترتيب مستقل ولا توجد عمولات مفعلة حالياً. تواصل معنا للاستفسارات أو لحذف المراسلات."]
 }[locale];
 return <div className="container-page trade"><h1>{c[0]}</h1><section className="trade-card">{c.slice(1).map(p=><p key={p}>{p}</p>)}<p>{{en:"We count planning steps, suggested budgets, part IDs and random quote references to improve the service. No payment or order is placed here. Photos and 3D previews may differ from the exact edition. If online partner applications are enabled, submitted contact details are stored with Supabase in France for follow-up. Contact us to access, correct or delete your data.",fr:"Nous comptons les étapes, budgets proposés, références des pièces et codes de devis. Aucun paiement ici. Les visuels peuvent différer. Si le formulaire partenaire est activé, les coordonnées envoyées sont hébergées chez Supabase en France pour le suivi. Contactez-nous pour tout accès, correction ou suppression.",ar:"نحصي مراحل الاختيار والميزانيات المقترحة ومعرفات القطع ورموز الطلبات. لا يتم الدفع هنا وقد تختلف الصور والنماذج عن المنتج. عند تفعيل طلب الشراكة نحفظ بيانات التواصل المرسلة لدى Supabase في فرنسا للمتابعة. تواصل معنا للاطلاع أو التصحيح أو الحذف."}[locale]}</p><a className="trade-back" href={"mailto:"+owner.email}>{owner.email}</a><Link href="/">BuildMyPC.ma →</Link></section></div>
}
