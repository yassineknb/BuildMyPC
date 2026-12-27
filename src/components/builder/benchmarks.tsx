"use client";
import {useI18n} from "@/lib/i18n";
const fps:Record<string,number[]>={"rtx-4090":[184,143],"rtx-4080-super":[159,119],"rx-9070-xt":[157,117],"rtx-4070-ti-super":[141,104],"rtx-5070":[133,96],"rtx-4070-super":[127,91],"rx-7800-xt":[118,85],"rtx-4060-ti-16":[89,61],"rtx-4060":[72,48],"rx-7600":[70,45],"rtx-3060":[62,42],"rx-6600":[52,25],"rtx-3050":[45,30],"gtx-1650":[27]};
const games:Record<string,{slug:string;resolution:number;results:Record<string,number>}>={
 "gpu-rtx-4060":{slug:"2701-nvidia-geforce-rtx-4060",resolution:1080,results:{"Fortnite":108,"Cyberpunk 2077":82,"Spider-Man Remastered":149,"Hogwarts Legacy":63,"Halo Infinite":93,"Hitman 3":109}},
 "gpu-rx-7600":{slug:"2686-amd-radeon-7600",resolution:1080,results:{"Fortnite":90,"Spider-Man Remastered":123,"Dying Light 2":81,"Call of Duty Modern Warfare II":123,"Hitman 3":108}},
 "gpu-rtx-3060":{slug:"2211-geforce-rtx-3060",resolution:1080,results:{"Watch Dogs Legion":61,"Death Stranding":129,"Shadow of the Tomb Raider":123,"Rainbow Six Siege":292}},
 "gpu-rtx-4070-super":{slug:"2791-nvidia-geforce-rtx-4070-super",resolution:1440,results:{"Resident Evil 4":140,"Starfield":67,"Watch Dogs Legion":152}}
};
export function Benchmarks({id}:{id?:string}){
 const {locale}=useI18n(),v=fps[id?.replace(/^gpu-/,"")??""];
 if(!v)return null;
 const game=games[id??""];
 const c={en:["Gaming speed","Frames per second. Higher means smoother motion. These are averages across games on a different PC. Your game, settings and processor matter."],fr:["Fluidité en jeu","Images par seconde. Plus le nombre est élevé, plus le mouvement est fluide. Moyennes sur un autre PC, variables selon le jeu, les réglages et le processeur."],ar:["أداء الألعاب","عدد الإطارات في الثانية. الرقم الأعلى يعني حركة أكثر سلاسة. متوسط ألعاب على جهاز آخر، يختلف حسب اللعبة والإعدادات والمعالج."]}[locale];
 return <details className="fps-note"><summary>{c[0]} · <bdi>1080p ≈ {v[0]} FPS</bdi></summary><p dir="ltr">Ultra · 1080p ≈ {v[0]} FPS {v[1]?" · 1440p ≈ "+v[1]+" FPS":""}</p><p>{c[1]}</p><a target="_blank" rel="noopener noreferrer" href={"https://www.tomshardware.com/reviews/gpu-hierarchy%2C4388"+(v[1]?"":"-2")+".html"}>Tom’s Hardware ↗</a>
 {game&&<div className="fps-results">
 <strong>{{en:"Game tests on a reference PC",fr:"Tests sur un PC de référence",ar:"اختبارات على جهاز مرجعي"}[locale]} · {game.resolution}p</strong>
 {Object.entries(game.results).map(([name,value])=><div key={name}><span>{name}</span><bdi>{value} FPS</bdi></div>)}
 <a href={"https://www.techspot.com/review/"+game.slug+"/"} target="_blank" rel="noopener noreferrer">TechSpot · {{en:"Test settings",fr:"Réglages du test",ar:"إعدادات الاختبار"}[locale]} ↗</a></div>}
 </details>
}
