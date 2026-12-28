import {notFound} from "next/navigation";
import Link from "next/link";
import {SITE_URL} from "@/lib/site";
import {guideLocales,langUrls,moroccoGuides} from "@/lib/morocco-guides";
type Props={params:Promise<{topic:string}>};
export function generateStaticParams(){return [...Object.keys(guideLocales),...moroccoGuides.map(g=>g[0])].map(topic=>({topic}))}
export const dynamicParams=false;
function content(slug:string){
 const hub=Object.hasOwn(guideLocales,slug)?guideLocales[slug as keyof typeof guideLocales]:null;
 const article=moroccoGuides.find(g=>g[0]===slug);
 if(!hub&&!article)notFound();
 return {hub,article,title:hub?.[0]??article![1],description:hub?.[1]??article![2],lang:hub?slug:"fr",url:"/maroc/"+slug};
}
export async function generateMetadata({params}:Props){
 const {title,description,url,hub}=content((await params).topic);
 return {title,description,alternates:{canonical:url,languages:hub?langUrls:undefined},openGraph:{title,description,url,images:["/images/gaming2.webp"],type:"article"}};
}
export default async function Page({params}:Props){
 const {hub,article,title,description,url,lang}=content((await params).topic);
 const schema={"@context":"https://schema.org","@type":"Article",headline:title,description,inLanguage:lang,url:SITE_URL+url,image:SITE_URL+"/images/gaming2.webp",author:{"@type":"Organization",name:"BuildMyPC.ma"}};
 return <article lang={lang} dir={["ar","ary"].includes(lang)?"rtl":"ltr"} className="container-page trade">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replaceAll("<","\\u003c")}}/>
 <nav className="flex gap-4 flex-wrap">{Object.entries(langUrls).map(([k,v],i)=><Link className="trade-back" href={v} key={k}>{["Français","English","عربي","دارجة"][i]}</Link>)}</nav>
 <h1>{title}</h1><p>{description}</p><section className="trade-card">
 {article?<><p>{article[3]}</p><Link className="btn btn-primary" href={article[4]}>{article[5]} →</Link></>:hub&&<>
 <Link className="trade-back" href="/smart-build">{hub[2]} →</Link><Link className="trade-back" href="/catalog?category=gpu">{hub[3]} →</Link></>}
 <h2>{hub?.[4]??"Autres guides"}</h2>
 {moroccoGuides.filter(g=>g!==article).map(g=><Link key={g[0]} className="trade-back" lang="fr" href={"/maroc/"+g[0]}>{g[1]} →</Link>)}
 </section></article>
}
