// Run locally from the project root with SKETCHFAB_TOKEN set in the shell.
// The token only goes to the Sketchfab API. Never use a NEXT_PUBLIC variable.
import fs from "node:fs";
const token=process.env.SKETCHFAB_TOKEN;
if(!token)throw Error("Set SKETCHFAB_TOKEN locally to authorize model downloads.");
const index=JSON.parse(fs.readFileSync("src/lib/models.ts","utf8").split("onlineViews:Record<string,string>=")[1].split(";")[0]);
const manifest="src/lib/downloads.json";
const installed=JSON.parse(fs.readFileSync(manifest,"utf8"));
async function api(id,suffix=""){
 const r=await fetch("https://api.sketchfab.com/v3/models/"+id+suffix,{headers:{Authorization:"Token "+token},redirect:"error"});
 if(!r.ok)throw Error("Sketchfab returned "+r.status);
 return r.json();
}
for(const [sku,id] of Object.entries(index)){
 if(installed[sku]&&fs.existsSync("public/models/"+sku+".glb"))continue;
 try{
  const m=await api(id);
  if(!m.isDownloadable||m.license?.label!=="CC Attribution")throw Error("Review the current license");
  const {glb}=await api(id,"/download");
  if(!glb?.url?.startsWith("https://"))throw Error("No GLB available");
  const r=await fetch(glb.url);
  if(!r.ok)throw Error("Download failed");
  const data=Buffer.from(await r.arrayBuffer());
  if(data.toString("ascii",0,4)!=="glTF"||data.readUInt32LE(8)!==data.length)throw Error("Invalid GLB");
  const json=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)));
  if([...(json.images||[]),...(json.buffers||[])].some(item=>item.uri&&!item.uri.startsWith("data:")))throw Error("Requires external files");
  const author=m.user.displayName;
  fs.writeFileSync("public/models/"+sku+".glb",data);
  installed[sku]={title:m.name,author,id,license:"by"};
  fs.appendFileSync("public/models/credits.txt","\n"+m.name+" by "+author+"\nhttps://sketchfab.com/models/"+id+"\nCC BY 4.0 https://creativecommons.org/licenses/by/4.0/\nScaled and positioned for the preview.\n");
  fs.writeFileSync(manifest,JSON.stringify(installed,null,2));
  console.log("Installed",sku);
 }catch(error){console.error(sku,error.message);process.exitCode=1;if(error.message.includes("401"))break}
}
