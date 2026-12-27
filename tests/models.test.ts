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

test("all compressed models decode with the viewer and have current cache keys",async()=>{
 const {MeshoptDecoder}=await import("three/examples/jsm/libs/meshopt_decoder.module.js");
 const {createHash}=await import("node:crypto");
 const {readdirSync}=await import("node:fs");
 const versions=JSON.parse(readFileSync("src/lib/model-versions.json","utf8"));
 await MeshoptDecoder.ready;
 let bytes=0;
 for(const f of readdirSync("public/models").filter(name=>name.endsWith(".glb"))){
  const b=readFileSync("public/models/fast/"+f);
  bytes+=b.length;
  assert.equal(versions[f.slice(0,-4)],createHash("sha256").update(b).digest("hex").slice(0,12),f);
  const end=20+b.readUInt32LE(12);
  const g=JSON.parse(b.toString("utf8",20,end));
  assert.ok(g.extensionsRequired.includes("EXT_meshopt_compression"));
  for(const v of g.bufferViews){
   const m=v.extensions?.EXT_meshopt_compression;
   if(!m)continue;
   const start=end+8+(m.byteOffset||0);
   MeshoptDecoder.decodeGltfBuffer(new Uint8Array(v.byteLength),m.count,m.byteStride,b.subarray(start,start+m.byteLength),m.mode,m.filter);
  }
 }
 assert.ok(bytes<30_000_000);
});
