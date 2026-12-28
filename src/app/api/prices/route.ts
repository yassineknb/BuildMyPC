import { after } from "next/server";
import { mergeQuotes } from "@/lib/quote-state";
import { market, lastChecks, type Offer } from "@/lib/market";
import { readOffer } from "@/lib/offer-parser";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;
const offers = [...new Map(Object.values(market).flat().map(o=>[o.url,o])).values()];
type Quote = Pick<Offer, "url" | "price" | "stock" | "liveAt">;
let queue: Offer[][] = [];
let rows: Quote[] = [];
let busy = false;
let issues: Record<string,Record<string,number>> = {};
function recordIssue(offer: Offer, reason: string) {
  const host = new URL(offer.url).hostname;
  const counts = issues[host] ??= {};
  counts[reason] = (counts[reason] ?? 0) + 1;
}
let version = 0, done = 0, next = 0;

async function update(o: Offer) {
  const res = await fetch(o.url, {
    redirect: "error", cache: "no-store", signal: AbortSignal.timeout(12500),
    headers: { Accept: "text/html", "Accept-Language":"fr-MA,fr;q=0.9", "User-Agent":"BuildMyPC/1.0 (+https://build-my-pc-orcin.vercel.app/prices)" }
  });
  if (!res.ok || !res.body || !res.headers.get("content-type")?.includes("text/html")) {
    recordIssue(o,res.ok ? "format" : String(res.status));
    await res.body?.cancel();
    if ([401,403,429].includes(res.status)) return "pause";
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
  if (!parsed) recordIssue(o, "unmatched");
  else rows = mergeQuotes(rows, [{ url: o.url, ...parsed, liveAt: new Date().toISOString() }], Date.now());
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
  rows = mergeQuotes(rows, lastChecks, Date.now());
  issues = {};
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
      try {
        if (await update(offer) === "pause" && group.length) {
          // Respect access denials and rate limits for the rest of this shop's scan.
          issues[new URL(offer.url).hostname].skipped = group.length;
          done += group.length + 1;
          continue;
        }
      } catch (error) {
        const cause = (error as {cause?: {code?:string}})?.cause?.code;
        recordIssue(offer, error instanceof Error && error.name === "TimeoutError" ? "timeout" :
          cause && /CERT|SIGNATURE|TLS|SSL/.test(cause) ? "certificate" : "network");
      }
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
  return Response.json({running:busy, version, done, total:offers.length, rows:mergeQuotes(rows,[],Date.now()), issues}, {
    headers: { "Cache-Control":"private, no-store" }
  });
}
