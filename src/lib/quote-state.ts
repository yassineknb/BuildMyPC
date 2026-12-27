import type {Offer} from "./market";
export type Quote = Pick<Offer, "url" | "price" | "stock" | "liveAt">;

// Different serverless instances may be at different points in a scan.
export function mergeQuotes(previous:Quote[], incoming:Quote[], now:number) {
  const quotes = new Map<string,Quote>();
  for (const row of [...previous, ...incoming]) {
    const when = Date.parse(row.liveAt ?? "");
    if (!Number.isFinite(when) || now - when > 20 * 60_000 || when > now+60_000) continue;
    const old = quotes.get(row.url);
    if (!old || when > Date.parse(old.liveAt!)) quotes.set(row.url, row);
  }
  return [...quotes.values()];
}

export function applyQuote(base:Offer, quote?: Quote):Offer {
  if (!quote?.liveAt || quote.url !== base.url) return {...base, stock:"Unknown", liveAt:undefined};
  return {...base, price:quote.price, stock:quote.stock, liveAt:quote.liveAt, checkedOn:quote.liveAt.slice(0,10)};
}

// A fresh "sold out" result is useful information but cannot be the preferred
// offer while another seller may still have the part.
const order = {InStock:0,Order:1,Unknown:2,OutOfStock:3};
export function compareOffers(a:Offer,b:Offer){
  return order[a.stock]-order[b.stock] || a.price-b.price || Number(!!b.liveAt)-Number(!!a.liveAt);
}
