import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const entries=JSON.parse(readFileSync("src/lib/downloads.json","utf8")) as Record<string,{title:string;author:string;id:string}>;
const credits=readFileSync("public/models/credits.txt","utf8");
test("All Sketchfab selections have distinct source IDs",()=>{
 assert.equal(new Set(Object.values(entries).map(m=>m.id)).size,17);
});
for(const [sku,m] of Object.entries(entries))test(sku+" is self-contained and credited",()=>{
 const b=readFileSync("public/models/"+sku+".glb");
 assert.equal(b.toString("ascii",0,4),"glTF");
 assert.equal(b.readUInt32LE(4),2);
 assert.equal(b.readUInt32LE(8),b.length);
 const g=JSON.parse(b.toString("utf8",20,20+b.readUInt32LE(12)));
 assert.ok(g.meshes.length&&g.scenes.length);
 for(const item of [...g.buffers,...(g.images||[])])assert.ok(!item.uri||item.uri.startsWith("data:"));
 assert.ok(credits.includes(m.id)&&credits.includes(m.author));
});
