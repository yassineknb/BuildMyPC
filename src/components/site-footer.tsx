"use client";
import Link from "next/link";
import {Logo} from "./logo";
import {useI18n} from "@/lib/i18n";

const groups=[
 [["builder","builder"],["smart-build","smart"],["showroom","showroom"],["saved","saved"]],
 [["catalog","catalog"],["used","used"],["prices","prices"],["compare","compare"]],
 [["guides","guides"],["upgrade","upgrade"],["estimator","estimator"],["settings","settings"]]
];
export function SiteFooter(){
 const {locale,language,t}=useI18n();
 const headings={
  en:["Plan your PC","Find parts","Help & tools","Your builds are saved in this browser. No account needed.","How prices work"],
  fr:["Créer mon PC","Trouver des pièces","Aide et outils","Vos configurations sont enregistrées dans ce navigateur, sans compte.","Comprendre les prix"],
  ar:["خطط لحاسوبك","ابحث عن القطع","مساعدة وأدوات","تُحفظ تجميعاتك في هذا المتصفح دون حساب.","كيف نحسب الأسعار"]
 }[locale];
 return <footer className="no-print site-end container-page">
 <div><Logo/><p>{headings[3]}</p><Link href="/dashboard">{t("nav.dashboard")} →</Link></div>
 {groups.map((group,i)=><section key={i}><h2>{headings[i]}</h2>{group.map(([href,key])=><Link key={key} href={"/"+href}>{t("nav."+key)}</Link>)}</section>)}
 <section><h2>BuildMyPC.ma</h2>
 <Link href="/assistant">{{en:"PC advisor",fr:"Conseiller PC",ar:"مساعد الحاسوب",ary:"عاونّي نختار"}[language]}</Link>
 <Link href={"/maroc/"+language}>{{en:"Morocco buying guide",fr:"Acheter au Maroc",ar:"دليل الشراء بالمغرب",ary:"كيفاش تشري فالمغرب"}[language]}</Link>
 <Link href="/shop">{{en:"Shop your build",fr:"Devis PC",ar:"عرض سعر تجميعتك"}[locale]}</Link>
 <Link href="/partners">{{en:"Partner with us",fr:"Devenir partenaire",ar:"كن شريكنا"}[locale]}</Link>
 <Link href="/privacy">{{en:"Privacy & terms",fr:"Confidentialité et conditions",ar:"الخصوصية والشروط"}[locale]}</Link></section>
 <aside><span>{t("common.estimatedNote")}</span><Link href="/methodology">{headings[4]} ↗</Link></aside>
 </footer>
}
