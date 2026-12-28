import type {UseCaseId,Build} from "./types";
import {analyzeCompatibility} from "./compatibility";
import {resolveParts,computePricing} from "./pricing";
import {generateSmartBuilds,screenFor} from "./smart-build";
import {makePartsList} from "./build-view";
import {market,soldOut} from "./market";
import {targetOffer} from "./price-watch";

const goals:[RegExp,UseCaseId][]=[
 [/stream|بث|ستريم/,"streaming"],[/workstation|cad|3d|محطة عمل|هندسة/,"workstation"],
 [/\b(ai|ia|llm|gpt)\b|machine learning|ذكاء/,"machine-learning"],
 [/code|coding|dev|programm|برمج|كود/,"programming"],[/montage|editing|مونتاج/,"video-editing"],
 [/\b4k\b/,"gaming-4k"],[/1440|\b2k\b/,"gaming-1440p"],[/jeu|gaming|gamer|valorant|fortnite|لعب|ألعاب|العاب|گيمينگ/,"gaming-1080p"],
 [/office|bureau|étud|etud|student|school|university|قرا|دراسة|طالب|خدمة|مكتب/,"office"]
];
export function intent(raw:string){
 const s=raw.toLowerCase().replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/(\d)[ ,\u202f](?=\d{3}\b)/g,"$1");
 const amounts=Array.from(s.replace(/\b(?:rtx|gtx|rx|i[3579])[\s-]*\d+/g,"").matchAll(/\b(\d{4,6}|\d{1,2}k)(?![\da-z])/g),m=>m[1].endsWith("k")?Number(m[1].slice(0,-1))*1000:Number(m[1]));
 const currency=s.match(/(\d{4,6})\s*(?:mad|dh|درهم|دراهم|در)/);
 const budget=currency?Number(currency[1]):amounts.find(n=>n>=2000&&n<=100000)??0;
 return {budget:budget>=2000&&budget<=100000?budget:null,useCase:goals.find(([pattern])=>pattern.test(s))?.[1],upgrade:/upgrade|طوّر|نطور|نبدل|ترقي|amélior/.test(s),used:/occasion|used|مستعمل/.test(s)};
}
export function recommend(budget:number,useCase:UseCaseId,used:boolean){
 if(!Number.isInteger(budget)||budget<2000||budget>100000)return null;
 const mode=used?"hybrid":"new";
 const set=generateSmartBuilds({budget,useCase,mode,cpuBrand:"any",gpuBrand:"any",resolution:screenFor(useCase),includePeripherals:false});
 const options=set.configs.flatMap(config=>{
   const check=analyzeCompatibility(resolveParts(config.components));
   const rows=makePartsList(config.components);
   if(check.status!=="compatible"&&check.status!=="warnings")return [];
   const prices=computePricing(config.components,mode);
   if(prices.knownPrices!==rows.length||prices.total>budget||rows.some(r=>soldOut(r.product.id,r.condition)))return [];
   const fresh=rows.filter(r=>targetOffer({id:r.product.id,condition:r.condition,target:r.price??0},market[r.product.id],Date.now())).length;
   const at=new Date().toISOString();
   const build:Build={name:"BuildMyPC",id:"advisor-"+crypto.randomUUID(),createdAt:at,updatedAt:at,public:false,budget,mode,useCase,components:config.components};
   return [{build,fresh,rows,total:prices.total,power:prices.powerEstimate,check}];
 });
 return options.sort((a,b)=>b.fresh-a.fresh||a.total-b.total)[0]??null;
}
