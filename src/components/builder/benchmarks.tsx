"use client";
import {useI18n} from "@/lib/i18n";
const fps:Record<string,number[]>={"rtx-4090":[184,143],"rtx-4080-super":[159,119],"rx-9070-xt":[157,117],"rtx-4070-ti-super":[141,104],"rtx-5070":[133,96],"rtx-4070-super":[127,91],"rx-7800-xt":[118,85],"rtx-4060-ti-16":[89,61],"rtx-4060":[72,48],"rx-7600":[70,45],"rtx-3060":[62,42],"rx-6600":[52,25],"rtx-3050":[45,30],"gtx-1650":[27]};
export function Benchmarks({id}:{id?:string}){
 const {locale}=useI18n(),v=fps[id?.replace(/^gpu-/,"")??""];
 if(!v)return null;
 const c={en:["Gaming speed","Frames per second. Higher means smoother motion. These are averages across games on a different PC. Your game, settings and processor matter."],fr:["Fluidité en jeu","Images par seconde. Plus le nombre est élevé, plus le mouvement est fluide. Moyennes sur un autre PC, variables selon le jeu, les réglages et le processeur."],ar:["أداء الألعاب","عدد الإطارات في الثانية. الرقم الأعلى يعني حركة أكثر سلاسة. متوسط ألعاب على جهاز آخر، يختلف حسب اللعبة والإعدادات والمعالج."]}[locale];
 return <details className="fps-note"><summary>{c[0]} · <bdi>1080p ≈ {v[0]} FPS</bdi></summary><p dir="ltr">Ultra · 1080p ≈ {v[0]} FPS {v[1]?" · 1440p ≈ "+v[1]+" FPS":""}</p><p>{c[1]}</p><a target="_blank" rel="noopener noreferrer" href={"https://www.tomshardware.com/reviews/gpu-hierarchy%2C4388"+(v[1]?"":"-2")+".html"}>Tom’s Hardware ↗</a></details>
}
