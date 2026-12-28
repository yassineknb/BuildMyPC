"use client";
import {useEffect,useState} from "react";
import {useI18n} from "@/lib/i18n";
import {landed,moroccoDay,rankReplies,validReply,type Reply} from "@/lib/morocco";
const words={
 en:["Compare store replies","Enter a full quote received from a shop. Include the same parts and services in each offer. Enter 0 only for a confirmed free or included charge.","Shop","Parts (MAD)","Delivery (MAD)","Assembly (MAD)","Warranty & after-sales service","Valid through","Add offer","Expired","Select","Decline","Remove","Selected","Save PDF / print","Entered by you · saved in this browser","Pickup","Delivery","Storage unavailable. Save a PDF before closing.","Reopen","Over budget","No replies yet","Delete this offer?","Declined"],
 fr:["Comparer les devis reçus","Saisissez un devis complet pour les mêmes pièces et services. Mettez 0 seulement si les frais sont inclus ou offerts.","Boutique","Pièces (MAD)","Livraison (MAD)","Montage (MAD)","Garantie et SAV","Valable jusqu’au","Ajouter","Expiré","Choisir","Refuser","Supprimer","Choisi","Imprimer / PDF","Saisi par vous · enregistré dans ce navigateur","Retrait","Livraison","Stockage indisponible. Imprimez avant de quitter.","Rouvrir","Hors budget","Aucun devis enregistré","Supprimer ce devis ?","Refusé"],
 ar:["قارن عروض المتاجر","أدخل عرضاً كاملاً لنفس القطع والخدمات. اكتب صفراً فقط إذا كانت الخدمة مجانية أو مشمولة.","المتجر","القطع بالدرهم","التوصيل بالدرهم","التركيب بالدرهم","الضمان وخدمة ما بعد البيع","صالح حتى","أضف العرض","منتهي","اختر","ارفض","حذف","تم الاختيار","طباعة أو حفظ PDF","أدخلتها بنفسك وتحفظ في هذا المتصفح","استلام","توصيل","التخزين غير متاح. احفظ نسخة قبل المغادرة.","إعادة فتح","فوق الميزانية","لا توجد عروض بعد","حذف هذا العرض؟","مرفوض"],
 ary:["قارن الأثمنة اللي جاوبوك بها","دخل ثمن نفس القطع والخدمات. كتب صفر غير إلا تأكدتي أن الخدمة داخلة فالثمن ولا فابور.","المحل","ثمن القطع","التوصيل","التركيب","الضمان وخدمة ما بعد البيع","العرض صالح حتى","زيد العرض","سالا","اختار","رفض","مسح","مختار","طبع ولا حفظ PDF","هاد الأثمنة دخلتيها نتا وكتبقى فهاد المتصفح","ناخدو من المحل","التوصيل","ما قدرناش نسجلو. حفظ PDF قبل ما تخرج.","عاود حل","فوق الميزانية","باقي ما زدتي حتى عرض","واش تمسح هاد العرض؟","مرفوض"]
};
export function Replies({identity,reference,city,pickup,shop,budget}:{identity:string;reference:string;city:string;pickup:boolean;shop:string;budget?:number|null}){
 const {language,locale}=useI18n(),c=words[language];
 const key="buildmypc.replies.v1."+identity;
 const [rows,set]=useState<Reply[]>([]),[error,failed]=useState(false),[loaded,ready]=useState(false);
 const [today,day]=useState(moroccoDay);
 useEffect(()=>{
  try{const items=JSON.parse(localStorage.getItem(key)||"[]");if(Array.isArray(items))set(items.filter(validReply))}
  catch{failed(true)}ready(true);
  const timer=setInterval(()=>day(moroccoDay()),60000);
  return ()=>clearInterval(timer)
 },[key]);
 function save(next:Reply[]){set(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{failed(true)}}
 function update(id:string,status:Reply["status"]){
   save(rows.map(r=>r.id===id?{...r,status}:status==="selected"&&r.status==="selected"?{...r,status:"received"}:r))
 }
 const money=(n:number)=>n.toLocaleString(locale,{maximumFractionDigits:2})+" MAD";
 return <details className="mt-4 replies" open={rows.length>0||undefined}>
 <summary>{c[0]} · {rows.length}</summary>
 <form key={shop+pickup} className="grid gap-3 mt-3 no-print" onSubmit={e=>{
  e.preventDefault();const f=e.currentTarget,v=new FormData(f);
  const r:Reply={id:crypto.randomUUID(),ref:reference,shop:String(v.get("shop")).trim(),parts:Number(v.get("parts")),shipping:pickup?0:Number(v.get("shipping")),assembly:Number(v.get("assembly")),warranty:String(v.get("warranty")).trim(),until:String(v.get("until")),collection:pickup,city:city.trim(),status:"received"};
  if(validReply(r)){save([...rows,r]);f.reset()}
 }}>
 <p>{c[1]}</p><label>{c[2]}<input required pattern=".*\S.*" name="shop" defaultValue={shop} className="input" maxLength={90}/></label>
 {["parts","shipping","assembly"].map((field,i)=>pickup&&i===1?null:<label key={field}>{c[i+3]}<input required className="input" name={field} type="number" step="0.01" min={i===0?0.01:0} max="1000000" inputMode="decimal"/></label>)}
 <label>{c[6]}<input className="input" name="warranty" maxLength={120}/></label>
 <label>{c[7]}<input required className="input" type="date" name="until"/></label>
 <button disabled={!loaded||!reference} className="btn btn-secondary">{c[8]}</button>
 </form>
 <p role="status">{error?c[18]:c[15]}</p>
 {rankReplies(rows,today).map(r=><article key={r.id} className="border-t border-line pt-3 mt-3">
 <h3 className="font-bold">{r.shop} · {money(landed(r))}</h3>
 <p>{r.city} {c[r.collection?16:17]} · {r.ref}</p>
 <p>{c[3]} {money(r.parts)} + {c[4]} {money(r.shipping)} + {c[5]} {money(r.assembly)}</p>
 <p>{c[6]} · {r.warranty||"—"}</p>
 <p>{c[7]} {r.until} · {r.until<today?c[9]:r.status==="selected"?c[13]:r.status==="declined"?c[23]:""} {budget&&landed(r)>budget?c[20]+" +"+money(landed(r)-budget):""}</p>
 <div className="flex flex-wrap gap-3 no-print">
 {r.until>=today&&r.status!=="selected"&&<button className="trade-back" onClick={()=>update(r.id,"selected")}>{c[10]}</button>}
 {r.until>=today&&<button className="trade-back" onClick={()=>update(r.id,r.status==="received"?"declined":"received")}>{r.status==="received"?c[11]:c[19]}</button>}
 <button className="trade-back" onClick={()=>{if(confirm(c[22]))save(rows.filter(x=>x.id!==r.id))}}>{c[12]}</button>
 </div></article>)}
 </details>
}
