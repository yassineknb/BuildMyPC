import { after } from "next/server";
import { market, type Offer } from "@/lib/market";
import { readOffer } from "@/lib/offer-parser";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;
const offers = Object.values(market).flat();
type Quote = Pick<Offer, "url" | "price" | "stock" | "liveAt">;
let queue: Offer[][] = [];
let rows: Quote[] = [];
let busy = false;
let version = 0, done = 0, next = 0;

async function update(o: Offer) {
  const res = await fetch(o.url, {
    redirect: "error", cache: "no-store", signal: AbortSignal.timeout(8000),
    headers: { Accept: "text/html" }
  });
  if (!res.ok || !res.body || !res.headers.get("content-type")?.includes("text/html")) {
    await res.body?.cancel();
    return;
  }
  const reader = res.body.getReader(), decoder = new TextDecoder();
  let html = "";
  try {
    while (html.length < 2500000) {
      const block = await reader.read();
      if (block.done) break;
      html += decoder.decode(block.value, { stream: true });
    }
  } finally { await reader.cancel(); }
  const parsed = readOffer(html, o);
  if (parsed) rows.push({ url: o.url, ...parsed, liveAt: new Date().toISOString() });
}

function startScan() {
  const groups = new Map<string, Offer[]>();
  for (const offer of offers) {
    const host = new URL(offer.url).hostname;
    const group = groups.get(host) ?? [];
    if (offer.condition === "used") group.unshift(offer);
    else group.push(offer);
    groups.set(host, group);
  }
  queue = [...groups.values()].sort((a,b) => Number(b[0].condition === "used") - Number(a[0].condition === "used") || b.length - a.length);
  rows = [];
  done = 0;
  version = Date.now();
}

// A host has at most one outstanding request. Yield to the other shops after each
// listing, then let the next poll resume the queue before the function deadline.
async function scanWindow() {
  const deadline = Date.now() + 40000;
  async function worker() {
    while (queue.length && Date.now() < deadline) {
      const group = queue.shift()!;
      const offer = group.shift()!;
      try { await update(offer); } catch { /* Keep the dated listing on failure. */ }
      done++;
      if (group.length) {
        await new Promise(resolve => setTimeout(resolve, 600));
        queue.push(group);
      }
    }
  }
  try { await Promise.all(Array.from({length: 5}, worker)); }
  finally {
    if (!queue.length) next = Date.now() + 900000;
    busy = false;
  }
}

export function GET() {
  if (!busy && (queue.length || Date.now() >= next)) {
    if (!queue.length) startScan();
    busy = true;
    // Detached promises are suspended between requests on serverless hosts.
    after(scanWindow);
  }
  return Response.json({running:busy, version, done, total:offers.length, rows}, {
    headers: { "Cache-Control":"private, no-store" }
  });
}
