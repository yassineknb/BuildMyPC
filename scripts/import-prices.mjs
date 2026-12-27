// Run with Node 24 and a trusted export of public merchant product pages.
// npm run prices:import -- <directory containing index.json and N.html files>
// index.json is an array of {url, checkedAt}. File 0.html belongs to entry 0.
// Use the response time from the collector in ISO UTC. Never substitute the import time.
import {readFileSync, writeFileSync} from "node:fs";
import {join} from "node:path";
import {readOffer} from "../src/lib/offer-parser.ts";

const folder = process.argv[2];
if (!folder) throw Error("Provide a merchant export folder");
const file = new URL("../src/lib/market.ts",import.meta.url);
const source = readFileSync(file,"utf8");
const start = source.indexOf("= {",source.indexOf("export const market:"))+2;
const end = source.indexOf("\n};",start)+2;
const data = JSON.parse(source.slice(start,end));
const listings = new Map(Object.values(data).flat().map(o=>[o.url,o]));
const index = JSON.parse(readFileSync(join(folder,"index.json"),"utf8"));
let updated = 0;
for (const [i,entry] of index.entries()) {
  const item = listings.get(entry?.url);
  const when = Date.parse(entry?.checkedAt);
  if (!item || !Number.isFinite(when) || when>Date.now() ||
      when<=Date.parse(item.checkedAt??item.checkedOn??"1970-01-01")) continue;
  const result = readOffer(readFileSync(join(folder,i+".html"),"utf8"),item);
  if (!result) continue;
  const checkedAt = new Date(when).toISOString();
  Object.assign(item,result,{checkedAt,checkedOn:checkedAt.slice(0,10)});
  updated++;
}
if (updated) writeFileSync(file, source.slice(0,start)+JSON.stringify(data,null,2)+source.slice(end));
console.log("Verified and updated",updated,"of",listings.size,"listings");
