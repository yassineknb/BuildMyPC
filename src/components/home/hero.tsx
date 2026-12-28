"use client";
import {useEffect} from "react";
import {record} from "@/lib/commerce";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {ArrowRight,Search,Rotate3d} from "lucide-react";
import {useI18n} from "@/lib/i18n";

const starts=[
 ["office",10000,"Office & study","Bureau et études","الدراسة والعمل"],
 ["gaming-1080p",11000,"1080p gaming","Jeux en 1080p","ألعاب بدقة 1080p"],
 ["programming",12000,"Programming","Programmation","البرمجة"],
 ["video-editing",15000,"Video editing","Montage vidéo","المونتاج"]
] as const;
export function HomeHero(){
 const {locale,nf}=useI18n(),router=useRouter();
 useEffect(()=>record("visit"),[]);
 const i=locale==="en"?2:locale==="fr"?3:4;
 const c={
 en:["Find a PC that fits","your budget.","Choose your parts or get a compatible list. Compare Moroccan shops before you buy.","Your budget","Help me choose","Build it myself","Explore a sample PC in 3D","What will you use it for?","Try a starting budget. Change it anytime.","Find a part","Search by name or model","Compare prices","Used parts","How it works","Set a budget","Choose how you’ll use your PC and what to include.","Review the parts","Check compatibility and preview the build in 3D.","Compare shops","Review stock and request a quote before paying a seller.","Run a PC shop?","Work with us","Search"],
 fr:["Un PC adapté à","votre budget.","Choisissez vos pièces ou obtenez une liste compatible. Comparez les boutiques marocaines avant d’acheter.","Votre budget","Aidez-moi à choisir","Choisir mes pièces","Voir un exemple en 3D","Pour quel usage ?","Essayez un budget de départ. Modifiez-le à tout moment.","Trouver un composant","Nom ou modèle","Comparer les prix","Occasion","Comment ça marche","Fixez un budget","Précisez votre usage et les accessoires souhaités.","Examinez les pièces","Vérifiez la compatibilité et explorez la config en 3D.","Comparez les boutiques","Vérifiez le stock et demandez un devis avant de payer.","Vous êtes revendeur ?","Devenir partenaire","Rechercher"],
 ar:["اختر حاسوباً يناسب","ميزانيتك","اختر القطع بنفسك أو احصل على قائمة متوافقة. قارن بين المتاجر المغربية قبل الشراء.","ميزانيتك","ساعدني في الاختيار","سأختار القطع بنفسي","شاهد مثالاً ثلاثي الأبعاد","ما استخدامك للحاسوب؟","جرّب ميزانية مبدئية وغيّرها متى شئت.","ابحث عن قطعة","الاسم أو الطراز","مقارنة الأسعار","قطع مستعملة","كيف يعمل الموقع؟","حدّد الميزانية","اختر استخدامك والملحقات المطلوبة.","راجع القطع","تحقق من التوافق وشاهد التجميعة ثلاثية الأبعاد.","قارن المتاجر","تأكد من التوفر واطلب عرض سعر قبل الدفع.","لديك متجر؟","تعاون معنا","بحث"]
 }[locale];
 return <div className="start-page">
 <section className="start-banner"><div className="start-inner">
 <div><h1>{c[0]} <em>{c[1]}</em></h1><p>{c[2]}</p>
 <form onSubmit={e=>{e.preventDefault();router.push("/smart-build?edit=1&budget="+new FormData(e.currentTarget).get("budget"))}}>
 <label htmlFor="amount">{c[3]} (MAD)</label><div><input id="amount" name="budget" dir="ltr" inputMode="numeric" type="number" min={2000} max={100000} required defaultValue={8000}/><button className="btn btn-primary">{c[4]} <ArrowRight size={17}/></button></div></form>
 <Link href="/builder">{c[5]} ↗</Link></div>
 <Link className="start-photo" href="/showroom"><img fetchPriority="high" src="/images/hero-pc.webp" alt="" /><span><Rotate3d size={19}/>{c[6]}</span></Link>
 </div></section>
 <div className="start-inner start-content">
 <section><h2>{c[7]}</h2><p>{c[8]}</p><div className="start-choices">{starts.map(s=><Link key={s[0]} href={"/smart-build?mode=hybrid&budget="+s[1]+"&useCase="+s[0]}><strong>{s[i]}</strong><span>{nf(s[1])} MAD ↗</span></Link>)}</div></section>
 <section className="start-search"><h2>{c[9]}</h2><form action="/catalog"><div><input type="search" required aria-label={c[10]} name="q" placeholder={c[10]+" · RTX 4060"} maxLength={100}/><button className="btn btn-secondary" aria-label={c[22]}><Search size={20}/></button></div></form><Link href="/prices">{c[11]} →</Link> <Link href="/used">{c[12]} →</Link></section>
 <section><h2>{c[13]}</h2><ol>{[14,16,18].map((k,j)=><li key={k}><strong>0{j+1} · {c[k]}</strong><p>{c[k+1]}</p></li>)}</ol></section>
 <aside><Link href="/guide-pc-maroc">{{en:"Buying a PC in Morocco · 5,000 to 10,000 MAD",fr:"PC gamer au Maroc · de 5 000 à 10 000 DH",ar:"شراء حاسوب في المغرب · من 5000 إلى 10000 درهم"}[locale]} →</Link></aside>
 <aside>{c[20]} <Link href="/partners">{c[21]} →</Link></aside>
 </div></div>
}
