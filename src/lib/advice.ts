import {getProduct,getProductsByCategory} from "./catalog";
import {analyzeCompatibility,getCompatibleOptions} from "./compatibility";
import {effectivePrice,resolveParts, type OverridesMap} from "./pricing";
import {stockRank} from "./market";
import type {Build,CategoryId} from "./types";

export const steps:CategoryId[]=["cpu","motherboard","ram","gpu","storage","cooler","case","psu"];
export function nextDecision(build:Build,overrides:OverridesMap={}){
 const parts=resolveParts(build.components);
 const errors=analyzeCompatibility(parts).issues.filter(i=>i.severity==="error");
 const issue=errors[0];
 const missing=steps.find(k=>!parts[k]);
 const category=issue&&issue.category!=="system"?issue.category:missing;
 const swaps=steps.flatMap(k=>{
  const old=build.components[k],p=getProduct(old?.productId);
  if(!old||!p)return [];
  const before=effectivePrice(p,old.condition,overrides);
  const spec=p.specs;
  return getCompatibleOptions(k,getProductsByCategory(k),parts).flatMap(q=>{
   if(q.id===p.id)return [];
   const after=effectivePrice(q,old.condition,overrides);
   if(after===null)return [];
   const check=analyzeCompatibility({...parts,[k]:q});
   if(issue){
    if(check.issues.some(i=>i.id===issue.id))return [];
   }else{
    if(!["ram","storage","psu","cooler","case"].includes(k)||!before||after>=before||stockRank(q.id,old.condition)>1)return [];
    if(check.issues.some(i=>i.severity==="warning"))return [];
    if((q.specs.ram?.capacityGb??0)<(spec.ram?.capacityGb??0)||(q.specs.storage?.capacityGb??0)<(spec.storage?.capacityGb??0)||q.specs.storage?.kind!==spec.storage?.kind)return [];
   }
   return [{category:k,id:q.id,name:q.name,condition:old.condition,cost:after,saved:(before??0)-after,stock:stockRank(q.id,old.condition)}];
  });
 });
 swaps.sort((a,b)=>a.stock-b.stock||b.saved-a.saved);
 return {category,issue,swap:swaps[0],completed:steps.filter(k=>!!parts[k]).length};
}
