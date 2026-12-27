import { NodeIO, Logger } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { prune, normals, dequantize, weld, meshopt, simplify, textureCompress } from "@gltf-transform/functions";
import { MeshoptSimplifier, MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";
import fs from "node:fs";
import { createHash } from "node:crypto";

const src = "public/models", out = src + "/fast";
const manifest = "src/lib/model-versions.json";
const hash = bytes => createHash("sha256").update(bytes).digest("hex").slice(0,12);
const rev = hash(Buffer.concat([fs.readFileSync(new URL(import.meta.url)),fs.readFileSync("package-lock.json")]));
fs.mkdirSync(out,{recursive:true});
// Remove the retired derivative left by older local builds.
fs.rmSync(out+"/ram-16-ddr4.glb",{force:true});
const stamp = out + "/inputs.json";
const previous = fs.existsSync(stamp) ? JSON.parse(fs.readFileSync(stamp)) : {};
const inputs = {}, versions = {};
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({"meshopt.encoder":MeshoptEncoder})
  .setLogger(new Logger(Logger.Verbosity.ERROR));
let total=0;
for (const file of fs.readdirSync(src).filter(f=>f.endsWith(".glb")).sort()) {
  const source = src + "/" + file, target = out + "/" + file;
  inputs[file] = rev + hash(fs.readFileSync(source));
  if (previous[file] !== inputs[file] || !fs.existsSync(target)) {
    const doc = await io.read(source);
    const pins = file === "cpu-r5-5600.glb";
    const dense = /psu-|mouse|gpu-rtx-4090/.test(file);
    const size = /ram-|kb-|gpu-rx/.test(file) ? 768 : 1024;
    if (pins) {
      // Separate normals on each pin prevent simplification. Rebuild them after welding.
      for (const mesh of doc.getRoot().listMeshes()) for (const part of mesh.listPrimitives()) {
        if (part.getAttribute("POSITION").getCount()>3000) part.setAttribute("NORMAL",null);
      }
      await doc.transform(dequantize());
    }
    await doc.transform(
      weld(),
      simplify({simplifier:MeshoptSimplifier, ratio:pins ? .08 : dense ? .21 : .56,
        error:pins ? .004 : dense ? .0012 : .00065}),
      ...(pins ? [normals(),weld()] : []),
      prune(),
      textureCompress({encoder:sharp,targetFormat:"webp",resize:[size,size],quality:83}),
      meshopt({encoder:MeshoptEncoder,level:"medium",quantizePosition:14,quantizeNormal:10})
    );
    await io.write(target,doc);
  }
  const data=fs.readFileSync(target);
  total+=data.length;
  versions[file.slice(0,-4)] = hash(data);
}
fs.writeFileSync(stamp,JSON.stringify(inputs));
const json=JSON.stringify(versions,null,2)+"\n";
if(!fs.existsSync(manifest)||fs.readFileSync(manifest,"utf8")!==json) fs.writeFileSync(manifest,json);
console.log(Object.keys(versions).length,"optimized models,",total,"bytes");
