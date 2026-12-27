"use client";
import {OfferLink} from "../commerce/offer-link";
import { ExternalLink } from "lucide-react";
import type { PartRow } from "@/lib/build-view";
import { market } from "@/lib/market";
import { useI18n } from "@/lib/i18n";
import { useBuildStore } from "@/lib/store";

const labels = {
  en:{ InStock:"In stock", Order:"On order", OutOfStock:"Sold out", Unknown:"Check stock", local:"Your price", none:"No seller listed" },
  fr:{ InStock:"En stock", Order:"Sur commande", OutOfStock:"Rupture", Unknown:"Stock à vérifier", local:"Votre prix", none:"Aucune boutique" },
  ar:{ InStock:"متوفر", Order:"حسب الطلب", OutOfStock:"نفد المخزون", Unknown:"تحقق من التوفر", local:"سعرك", none:"لا يوجد متجر" }
};

export function OfferStatus({row, link=false}:{row:PartRow;link?:boolean}) {
  const {locale}=useI18n();
  const override=useBuildStore(s=>s.priceOverrides[row.product.id]);
  const personal=(row.condition==="used"?override?.usedPrice:override?.newPrice)!==undefined;
  const offer=market[row.product.id]?.find(o=>o.condition===row.condition);
  const copy=labels[locale];
  if(!offer) return <span className="offer-state">{personal?copy.local:copy.none}</span>;
  const host=new URL(offer.url).hostname.replace(/^www\./,"");
  return <div className="offer-state" data-status={offer.stock}>
    <span>{personal && copy.local+" · "}{copy[offer.stock]}</span>
    {link && <OfferLink url={offer.url} target="_blank" rel="noopener noreferrer"
      aria-label={host+" · "+row.product.name}><bdi>{host}</bdi><ExternalLink size={13}/></OfferLink>}
  </div>;
}
