"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ZoomIn, ZoomOut, Layers, Rotate3D, RotateCcw } from "lucide-react";
import { needsModel } from "@/lib/preview";
import { preload } from "react-dom";
import {models,onlineViews,modelUrl} from "@/lib/models";
import {gpuDesign} from "@/lib/surfaces";
import type {Lighting} from "./builder/scene";
import { getProduct } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import type { Build } from "@/lib/types";

function Rotor(){
  return <div className="rotor"><svg viewBox="0 0 100 100">
    {Array.from({length:11},(_,i)=><path key={i} transform={"rotate("+i*360/11+" 50 50)"} d="M46 45Q20 25 44 7Q59 4 65 10Q46 18 54 44Z" fill="currentColor" fillOpacity=".45" stroke="#fff6" strokeWidth=".6"/>)}
    <circle cx="50" cy="50" r="13" fill="#151519" stroke="#ccc"/>
    <path d="M44 54l5-9h3l-5 9zm6 0 5-9h2l-5 9z" fill="white"/>
  </svg></div>
}
const labels={
 fr:["Faire pivoter","Vue éclatée","Assembler","Réinitialiser","Aperçu schématique"],
 en:["Rotate","Separate parts","Put together","Reset view","Schematic preview"],
 ar:["تدوير","تفكيك","تجميع","إعادة ضبط","عرض توضيحي"]
};
function Diagram({build,mini=false,tint="#ff66ce"}:{build:Build;mini?:boolean;tint?:string}){
 const {locale}=useI18n();
 const l=labels[locale];
 const [angle,turn]=useState(-34);
 const [open,explode]=useState(false);
 const start=useRef(0);
 const parts=build.components;
 return <div className={"showroom"+(mini?" compact":"")} dir="ltr" style={{"--led":tint} as CSSProperties}>
   <div className="orbit" aria-hidden="true" onPointerDown={e=>{
     e.currentTarget.setPointerCapture(e.pointerId);start.current=e.clientX-angle*2;
   }} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))turn((e.clientX-start.current)/2)}}>
    <div data-case={parts.case?.productId} className={"rig"+(open?" split":"")} style={{transform:"rotateX(-15deg) rotateY("+angle+"deg) scale("+(open ? .73 : 1)+")"}}>
      <div className="rear panel"><i/></div>
      <div className="board" style={{opacity:parts.motherboard?1:.17,backgroundImage:parts.motherboard?"url(/parts/"+parts.motherboard.productId+".webp)":undefined}}>
        <div className="sink"/><div className="slots"/><div className="pins"/>
      </div>
      {parts.storage&&<div className="drive" style={{backgroundImage:"url(/parts/"+parts.storage.productId+".webp)"}}/>}
      {parts.cpu&&<div className="socket" style={{backgroundImage:"url(/parts/"+parts.cpu.productId+".webp)"}}/>}
      {parts.cooler&&<><div className="pump"><b>///</b></div><svg className="pipes" viewBox="0 0 300 340">{[0,12].map(y=><path key={y} d={`M110 ${123+y} C230 ${230+y} 255 ${64+y} 165 18`} stroke="#27272a" strokeWidth="10" fill="none"/>)}</svg></>}
      {parts.ram&&<div className="sticks"/>}
      {parts.gpu&&<div className="graphics"><b>{getProduct(parts.gpu.productId)?.brand.toUpperCase()}</b><i/></div>}
      {parts.psu&&<div className="supply"><i/><b>ATLAS</b></div>}
      <div className="end panel"></div>
      <div className="intake panel">{(parts.case||parts.fans)&&<><Rotor/><Rotor/><Rotor/></>}</div>
      <div className="roof panel"><i/></div><div className="base panel"/>
      <div className="glass panel" style={{opacity:parts.case?1:.35}}/>
    </div>
   </div>
   <div className="rig-controls">
     <button aria-label={l[0]} title={l[0]} onClick={()=>turn(angle+45)}><Rotate3D size={17}/>{!mini&&l[0]}</button>
     <button aria-pressed={open} onClick={()=>explode(!open)}><Layers size={15}/>{open?l[2]:l[1]}</button>
     <button aria-label={l[3]} title={l[3]} onClick={()=>{turn(-34);explode(false)}}><RotateCcw size={15}/></button>
   </div>
   {mini&&<small>{l[4]}</small>}
 </div>
}




type Viewer=ReturnType<typeof import("./builder/scene").mountPC>;
function Live({build,mini,demo}:{build:Build;mini:boolean;demo:boolean}){
 const {locale,t}=useI18n();
 const canvas=useRef<HTMLCanvasElement>(null),viewer=useRef<Viewer|null>(null);
 const [open,explode]=useState(false),[failed,fail]=useState(false),[ready,start]=useState(false);
 const l=labels[locale];
 const [missing,setMissing]=useState<string[]>([]);
 const [loaded,setLoaded]=useState<string[]>([]);
 const [lighting,setLighting]=useState<Lighting>(demo?"aurora":"stock");
 const [focus,inspect]=useState("");
 const words={
  en:["View","Whole PC","Lighting","Standard","Pink & blue","Ice blue","Off","Model reference","Approximate 3D view. Check the product photo for exact details.","Zoom in","Zoom out"],
  fr:["Vue","PC complet","Éclairage","Standard","Rose et bleu","Bleu glacier","Éteint","Modèle de référence","Vue 3D indicative. Consultez la photo du produit pour les détails.","Agrandir","Réduire"],
  ar:["عرض","الحاسوب بالكامل","الإضاءة","عادي","وردي وأزرق","أزرق","إيقاف","الطراز المرجعي","العرض تقريبي. راجع صورة المنتج للتفاصيل.","تكبير","تصغير"]
 }[locale];
 const [samples,setSamples]=useState<Record<string,string>>(demo?{fans:"uni"}:{});
 const options:Record<string,string[]>={gpu:["gpu-rtx-4060","gpu-rtx-4090","gpu-rtx-5070","gpu-rx-9070-xt","gpu-rtx-4060-ti-16","gpu-gtx-1650","trio","fe"],motherboard:["b550","ace"],cpu:["cpu-i5-12400f","cpu-i7-14700k","cpu-r7-5700x3d","cpu-r5-5600","cpu-r5-7600","cpu-r7-7800x3d","cpu-r9-7950x","ryzen"],storage:["ssd-990pro-1tb","drives"],fans:["uni"],ram:["ram-16-ddr5"],psu:["psu-rm1000e"]};
 const selected=getProduct(samples[focus]||build.components[focus]?.productId);
 const credit=models[samples[focus]||selected?.id||""];
 const detailed=Object.entries(build.components).filter(([k,v])=>v&&models[samples[k]||v.productId]&&!missing.includes(samples[k]||v.productId)&&(!focus||focus===k));
 const copy={
   en:["Inspect in 3D","Other parts use simplified shapes.","See the community 3D model on Sketchfab ↗","Model by","Simplified model. See the photo for exact details."],
   fr:["Explorer en 3D","Les autres pièces sont simplifiées.","Voir le modèle 3D sur Sketchfab ↗","Modèle par","Modèle simplifié. Consultez la photo pour les détails."],
   ar:["عرض ثلاثي الأبعاد","باقي القطع معروضة بشكل تقريبي.","عرض النموذج على Sketchfab ↗","تصميم","نموذج تقريبي. راجع الصورة للتفاصيل."]
 }[locale];
 const waiting=Object.entries(build.components).filter(([k,v])=>v&&needsModel(k,build,focus,open,samples)&&models[samples[k]||v.productId]&&!loaded.includes(samples[k]||v.productId));
 // Fetch the visible parts while Three.js downloads and the GPU initializes.
 for (const [key,part] of waiting) {
  const id=samples[key]||part!.productId;
  if(!missing.includes(id))preload(modelUrl(id),{as:"fetch",crossOrigin:"anonymous"});
 }
 const previous=useRef(build.components);
 const [changed,setChanged]=useState<string>();
 useEffect(()=>{
  const changes=Object.keys({...previous.current,...build.components}).filter(k=>build.components[k]?.productId!==previous.current[k]?.productId);
  const diff=changes.length===1?changes[0]:undefined;
  previous.current=build.components;
  setChanged(diff?build.components[diff]?.productId:undefined);
  if(changes.length){inspect("");if(!demo)setSamples({})}
  if(changes.length)explode(diff==="cpu"&&!!build.components.cpu&&!!build.components.cooler);
 },[build.components]);
 useEffect(()=>{
  let cancelled=false;
  const node=canvas.current;
  const onLost=()=>{cancelled=true;viewer.current?.dispose();viewer.current=null;fail(true)};
  node?.addEventListener("webglcontextlost",onLost);
  import("./builder/scene").then(({mountPC})=>{
   if(!cancelled&&canvas.current){viewer.current=mountPC(canvas.current,setLoaded,id=>setMissing(old=>[...old,id]));start(true)}
  }).catch(()=>{if(!cancelled)fail(true)});
  return ()=>{cancelled=true;node?.removeEventListener("webglcontextlost",onLost);viewer.current?.dispose();viewer.current=null}
 },[]);
 useEffect(()=>{viewer.current?.update(build,open,lighting,focus,samples)},[build.components,open,ready,lighting,focus,loaded,samples]);
 if(failed)return <><p role="status" className="p-3 text-sm">{{en:"3D isn’t available on this device. Here’s a diagram of your parts.",fr:"3D indisponible sur cet appareil. Voici un schéma de vos pièces.",ar:"العرض ثلاثي الأبعاد غير متاح على هذا الجهاز. إليك مخطط القطع."}[locale]}</p><Diagram build={build} mini={mini}/></>;
 const loadingLabel={en:"Loading 3D parts",fr:"Chargement des pièces",ar:"جار تحميل القطع"}[locale];
 const pendingNames=waiting.length===1?t("category."+waiting[0][0]):String(waiting.length||"");
 const help={en:"Drag to rotate 360° · Scroll or pinch to zoom",fr:"Rotation 360° par glissement · Zoom à deux doigts ou à la molette",ar:"اسحب للتدوير 360° · قرّب بإصبعين أو بعجلة الفأرة"}[locale];
 return <div className="live-model" dir="ltr">
 <div className="view-options" dir={locale==="ar"?"rtl":"ltr"}>
 <label>{words[0]}<select value={focus} onChange={e=>{inspect(e.target.value);explode(false);setChanged(undefined);viewer.current?.reset()}}>
 <option value="">{words[1]}</option>
 {Object.entries(build.components).map(([k,v])=>v&&<option key={k} value={k}>{getProduct(samples[k])?.name||models[samples[k]]?.title||getProduct(v.productId)?.name}</option>)}
 </select></label>
 <label>{words[2]}<select value={lighting} onChange={e=>setLighting(e.target.value as Lighting)}>{["stock","aurora","ice","off"].map((v,i)=><option key={v} value={v}>{words[3+i]}</option>)}</select></label>
 </div>
 <canvas ref={canvas} aria-label={help} tabIndex={0} onKeyDown={e=>{
 if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();viewer.current?.rotate(e.key==="ArrowRight" ? .25 : -.25)}
 }}/>
 <div className="model-change" aria-live="polite">{changed&&<><img src={"/parts/"+changed+".webp"} alt=""/>{getProduct(changed)?.name}</>}</div>
 {!focus&&!build.components.case&&<p>{{en:"Choose a case to see its shape and fans",fr:"Choisissez un boîtier pour remplacer le cadre",ar:"اختر صندوقًا لاستبدال الإطار"}[locale]}</p>}<p>{waiting.some(([k,v])=>missing.includes(samples[k]||v!.productId))?{en:"A model could not load. Showing a simplified view.",fr:"Modèle indisponible. Vue simplifiée.",ar:"تعذر تحميل النموذج. عرض مبسط."}[locale]:!ready||waiting.length?loadingLabel+(pendingNames?" · "+pendingNames:"…"):help}</p>
 <div className="rig-controls">
 <button aria-label={l[0]} title={l[0]} onClick={()=>viewer.current?.rotate(Math.PI/4)}><Rotate3D size={16}/></button>
 <button aria-label={words[9]} title={words[9]} onClick={()=>viewer.current?.zoom(.82)}><ZoomIn size={16}/></button>
 <button aria-label={words[10]} title={words[10]} onClick={()=>viewer.current?.zoom(1.22)}><ZoomOut size={16}/></button>
 <button aria-pressed={open} onClick={()=>{if(focus)inspect("");else explode(!open)}}><Layers size={15}/>{focus?words[1]:open?l[2]:l[1]}</button>
 <button aria-label={l[3]} title={l[3]} onClick={()=>{viewer.current?.reset();inspect("");explode(false)}}><RotateCcw size={15}/></button>
 </div>
 {!mini&&Object.keys(options).some(k=>build.components[k])&&<details className="trial" open={demo||Object.values(samples).some(Boolean)} dir={locale==="ar"?"rtl":"ltr"}>
 <summary>{{en:"Try other parts in 3D",fr:"Essayer des pièces en 3D",ar:"جرّب قطعًا ثلاثية الأبعاد"}[locale]}</summary>
 <div className="view-options">{Object.entries(options).filter(([k])=>build.components[k]&&options[k].some(id=>id!==build.components[k]?.productId)).map(([k,ids])=><label key={k}>{t("category."+k)}<select value={samples[k]||""} onChange={e=>{setSamples({...samples,[k]:e.target.value});if(focus!==k)inspect("");explode(false);viewer.current?.reset()}}>
 <option value="">{getProduct(build.components[k]?.productId)?.name}</option>
 {ids.filter(id=>id!==build.components[k]?.productId).map(id=><option key={id} value={id}>{models[id]?.title||getProduct(id)?.name}</option>)}</select></label>)}</div>
 <small>{{en:"Preview only. Your parts list and prices stay the same.",fr:"Aperçu uniquement. Votre liste et les prix restent inchangés.",ar:"للمعاينة فقط. لن تتغير قائمة القطع أو الأسعار."}[locale]}</small>
 </details>}
 {!focus&&build.components.gpu&&models[samples.gpu||build.components.gpu.productId]&&<p>{{en:"Graphics card shown",fr:"Carte affichée",ar:"البطاقة المعروضة"}[locale]} · {models[samples.gpu||build.components.gpu.productId].title} · {{en:"Seller editions can differ",fr:"La version vendue peut varier",ar:"قد يختلف إصدار المتجر"}[locale]}</p>}{selected&&<a href={"/catalog/"+selected.slug} className="reference-photo"><img src={"/parts/"+selected.id+".webp"} alt={selected.name}/><span>{words[7]} · {!models[selected.id]&&gpuDesign[selected.id]} {selected.name} ↗</span></a>}
 {!mini&&<div className="model-info" dir={locale==="ar"?"rtl":"ltr"}>
 {selected&&!samples[focus]&&!models[selected.id]&&onlineViews[selected.id]&&<a target="_blank" rel="noopener noreferrer" href={"https://sketchfab.com/models/"+onlineViews[selected.id]}>{copy[2]}</a>}
 {detailed.length>0&&!focus&&<div>{copy[0]} {detailed.map(([key])=><button key={key} onClick={()=>{inspect(key);explode(false);viewer.current?.reset()}}>{t("category."+key)} ↗</button>)}</div>}
 {focus&&detailed.length>0&&credit&&<div>{credit.title} · {copy[3]} <a href={"https://sketchfab.com/models/"+credit.id} target="_blank" rel="noreferrer">{credit.author}</a> · <a href={"https://creativecommons.org/licenses/"+credit.license+"/4.0/"} target="_blank" rel="noreferrer">CC {credit.license.toUpperCase()}</a></div>}
 {(!focus||!detailed.length)&&<span>{focus?copy[4]:detailed.length?copy[1]:words[8]}</span>}
 <a href="/models/credits.txt" target="_blank" rel="noreferrer">{{en:"3D credits",fr:"Crédits 3D",ar:"المصادر"}[locale]}</a>
 </div>}
 </div>
}
const viewLabels={
 fr:["Photo","Composants","Vue 3D","PC illustratif","Précédent","Suivant"],
 en:["Example PC","Part photos","Live 3D","Example PC","Previous","Next"],
 ar:["صورة","القطع","مخطط 3D","صورة توضيحية","السابق","التالي"]
};
export function Tower({build,mini=false,tint,demo=false}:{build:Build;mini?:boolean;tint?:string;demo?:boolean}){
 const {locale}=useI18n();
 const names=viewLabels[locale];
 const [tab,setTab]=useState(2);
 useEffect(()=>{setTab(2)},[build.components]);
 const [cursor,setCursor]=useState(0);
 const items=Object.values(build.components).map(p=>getProduct(p?.productId)).filter(p=>!!p);
 const view=tab===1&&!items.length?2:tab;
 const product=items[cursor%items.length];
 const start=useRef(0);
 function move(delta:number){setCursor((cursor+items.length+delta)%items.length)}
 return <div className={"studio"+(mini?" small":"")} data-view={view}>
 {view===2?<Live build={build} mini={mini} demo={demo}/>:
 <div className="photo-frame" dir="ltr" onPointerDown={e=>{start.current=e.clientX}} onPointerUp={e=>{if(view===1&&Math.abs(e.clientX-start.current)>45)move(e.clientX<start.current?1:-1)}}>
 {view===0?<><img draggable={false} className="hero-shot" src="/images/gaming2.webp" alt={names[3]}/><small>{names[3]}</small></>:
 <><img draggable={false} className="part-shot" src={"/parts/"+product.id+".webp"} alt={product.name}/>
 <button aria-label={names[4]} onClick={()=>move(-1)}>‹</button><button aria-label={names[5]} onClick={()=>move(1)}>›</button>
 <a href={"/catalog/"+product.slug}>{cursor%items.length+1} / {items.length} · {product.name} ↗</a></>}
 </div>}
 {!demo&&<div className="studio-tabs">{names.slice(0,3).map((name,i)=><button key={i} disabled={i===1&&!items.length} onClick={()=>setTab(i)} aria-pressed={view===i}>{name}</button>)}</div>}
 </div>
}
