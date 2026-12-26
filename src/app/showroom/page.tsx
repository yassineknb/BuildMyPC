"use client";
import Link from "next/link";
import {useState} from "react";
import {Tower} from "@/components/tower";
import {PRESET_BUILDS} from "@/lib/sample-builds";
import {useI18n} from "@/lib/i18n";
import type {Build} from "@/lib/types";
const pc:Build={...PRESET_BUILDS[0],components:{...PRESET_BUILDS[0].components,
 cpu:{productId:"cpu-r5-7600",condition:"new"},motherboard:{productId:"mb-b650-atx",condition:"new"},
 ram:{productId:"ram-16-ddr5",condition:"new"},gpu:{productId:"gpu-rtx-4060",condition:"new"},
 storage:{productId:"ssd-990pro-1tb",condition:"new"},psu:{productId:"psu-rm1000e",condition:"new"}}};
const desk:Build={...pc,components:{...pc.components,keyboard:{productId:"kb-keychron-k8",condition:"new"}}};
export default function Showroom(){
 const {locale}=useI18n();
 const [keyboard,toggle]=useState(false);
 const [title,action,key]={en:["Example gaming PC","Build your PC","Show Keychron K8 keyboard"],fr:["Exemple de PC gamer","Créer mon PC","Afficher le clavier Keychron K8"],ar:["حاسوب ألعاب نموذجي","ابدأ التجميع","إظهار لوحة المفاتيح Keychron K8"]}[locale];
 return <section className="show-demo"><header><h1>{title}</h1><Link href="/builder">{action} →</Link></header>
 <label className="flex items-center gap-2 pb-3 cursor-pointer"><input type="checkbox" checked={keyboard} onChange={e=>toggle(e.target.checked)}/>{key}</label>
 <div className="bench-photo"><Tower demo build={keyboard?desk:pc}/></div></section>
}
