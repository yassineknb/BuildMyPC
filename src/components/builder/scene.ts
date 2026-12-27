import { needsModel } from "@/lib/preview";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {getProduct} from "@/lib/catalog";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
import {models,onlineViews,modelUrl} from "@/lib/models";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import {surfaces,gpuDesign} from "@/lib/surfaces";
import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";
import {resolveParts} from "@/lib/pricing";
import type {Build} from "@/lib/types";

const graphite=0x262831, ink=0x10121a, steel=0x9298a5, pink=0xff54ca, ice=0x68deff;
function destroy(root:T.Object3D,shared=false){
 root.traverse(o=>{if(o instanceof T.Mesh || o instanceof T.LineSegments){
  if(o.userData.shared&&!shared){if(o.userData.localMaterial)o.material.dispose();return;}
  o.geometry.dispose();for(const t of Object.values(o.material))if(t instanceof T.Texture && !t.userData.surface)t.dispose();o.material.dispose();
 }});
 root.clear();
}
export type Lighting="stock"|"aurora"|"ice"|"off";
function assembly(root:T.Group,build:Build,open:boolean,lighting:Lighting,textureFor:(id:string)=>T.Texture,focus:string,assets:Map<string,T.Group>,preview:Record<string,string>){
 const custom=lighting==="aurora"||lighting==="ice";
 function surface(id:string,x:number,y:number,z:number,w:number,h:number,plane="front"){
  if(!surfaces.has(id))return;
  const map=textureFor(id);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  if(id.startsWith("gpu-")){map.repeat.set(.95,id==="gpu-rtx-4060" ? .77 : .84);map.offset.set(.045,.015);}
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.51,metalness:.09}));
  if(plane==="top")mesh.rotation.x=-Math.PI/2;
  if(plane==="ram")mesh.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");
  mesh.position.set(x,y,z);group.add(mesh);
 }
 const p=resolveParts(build.components);
 let group=root;
 function place(id:string,x:number,y:number,z:number,length:number,axis:"x"|"z",rotate=false,index=0){
  id=id||build.components[group.name]?.productId||"";
  const source=assets.get(id);
  if(!source)return false;
  const model=source.clone();
  const bounds=source.userData.bounds as T.Box3;
  const holder=new T.Group();
  model.position.sub(bounds.getCenter(new T.Vector3()));
  holder.add(model);
  holder.scale.setScalar(length/bounds.getSize(new T.Vector3())[axis]);
  if(rotate){
   if(focus==="ram"){holder.rotation.y=-Math.PI/2;y=index===0?-24:24;x=0;z=0}
   else holder.rotation.x=Math.PI/2;
  }
  if(id==="b550"||id==="ace")holder.rotation.set(Math.PI/2,Math.PI/2,0,"XYZ");
  if(id==="drives"||id==="ryzen")holder.rotation.x=Math.PI/2;
  if(id==="trio")holder.rotation.x=focus==="gpu"?-1.25:Math.PI;
  if(id==="fe")holder.rotation.x=focus==="gpu"?2.16:-2.17;
  if(id==="uni"){
   holder.rotation.x=Math.PI;
   if(custom)holder.traverse(o=>{if(o instanceof T.Mesh&&o.material.name==="material"){
    o.material=new T.MeshBasicMaterial({color:lighting==="ice"?ice:pink});o.userData.localMaterial=true;
   }});
  }
  if(id==="gpu-rtx-4060")holder.traverse(o=>{if(o instanceof T.Mesh&&o.material.name.startsWith("rgb_light")){o.material=o.material.clone();o.material.emissive.set(lighting==="aurora"?pink:ice);o.material.emissiveIntensity=lighting==="off"?0:.75;o.userData.localMaterial=true}});
  if(onlineViews[id]){
   const size=bounds.getSize(new T.Vector3());
   holder.rotation.set(0,0,0);
   holder.scale.setScalar(length/Math.max(size.x,size.y,size.z));
   if(group.name==="cpu"&&id!=="cpu-r9-7950x"||group.name==="storage")holder.rotation.x=Math.PI/2;
   if(group.name==="psu")holder.rotation.y=-Math.PI/2;
   if(id==="cpu-r9-7950x")holder.rotation.y=Math.PI;
   if(id==="cpu-r7-5700x3d"){
    const normal=new T.Vector3(.46,.44,.78).normalize();
    const up=normal.clone().cross(new T.Vector3(.87,-.42,-.27)).normalize();
    const right=up.clone().cross(normal);
    holder.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(right,up,normal).transpose());
    holder.scale.setScalar(length/(size.x*.84));
   }
   if(id==="gpu-rtx-4090")holder.rotation.x=Math.PI/2;
   if(id==="gpu-rtx-5070")holder.rotation.set(0,Math.PI/2,Math.PI/2,"XYZ");
   if(id==="gpu-rx-9070-xt"||id==="gpu-rtx-4090")holder.traverse(o=>{if(o instanceof T.Mesh&&/rgb/i.test(o.material.name)){o.material=o.material.clone();o.userData.localMaterial=true;o.material.emissive?.set(lighting==="aurora"?pink:ice);o.material.emissiveIntensity=lighting==="off"?0:.5}});
   if(id==="gpu-rtx-4060-ti-16"){
    holder.rotation.set(Math.PI/2,Math.PI,0,"XYZ");
    holder.scale.y*=.77;
   }

   if(group.name==="gpu"&&focus==="gpu")holder.rotateOnWorldAxis(new T.Vector3(1,0,0),id==="gpu-rtx-5070"?1.32:-1.32);
   if(group.name==="ram"){
    // This source is a textured relief. Give it a dark core and two outward faces.
    holder.rotation.set(Math.PI/2,Math.PI/2,0,"XYZ");
    holder.rotateOnWorldAxis(new T.Vector3(0,0,1),Math.PI);
    if(focus!=="ram"){holder.rotateOnWorldAxis(new T.Vector3(0,0,1),Math.PI/2);holder.rotateOnWorldAxis(new T.Vector3(0,1,0),Math.PI/2)}
    else y=0;
    const vertical=focus!=="ram";
    box(x,y,z,vertical?6:132,vertical?132:37,vertical?37:6,ink,1);
    const back=holder.clone();
    back.rotateOnWorldAxis(new T.Vector3(0,vertical?0:1,vertical?1:0),Math.PI);
    back.position.set(x-(vertical?3.1:0),y,z-(vertical?0:3.1));group.add(back);
    if(vertical)x+=3.1;else z+=3.1;
   }
   if(group.name==="keyboard"&&focus==="keyboard")holder.rotation.x=.85;
  }
  holder.position.set(x,y,z);group.add(holder);
  return true;
 }
 const split=open?1:0;
 const extras=[p.monitor,p.keyboard,p.mouse].filter(Boolean);
 if(extras.length){
  part("desk");
  const mx=-428;
  if(p.monitor){part("monitor");
   box(mx,10,0,360,215,12,ink,5);
   box(mx,10,7,348,200,3,0x212036);
   for(let i=0;i<25;i++)box(mx-145+i*12,5,10,6,50+Math.cos(i*.4)*35,2,i<13?ice:pink,0,true);
   box(mx,-140,-12,24,142,24,graphite);box(mx,-211,7,140,9,90,graphite);
   label(p.monitor.name,mx,-62,10,200,16);
  }
  if(p.keyboard){part("keyboard");if(!place(p.keyboard.id,mx,-200,130,282,"x")){
   box(mx,-201,130,282,13,96,ink,4);
   for(let i=0;i<5;i++)for(let j=0;j<15;j++)box(mx-126+j*18,-191,94+i*18,16,8,16,j%6===0?pink:steel);}
  }
  if(p.mouse){part("mouse");if(!place(p.mouse.id,-248,-194,126,92,"z")){const mouse=disc(-248,-192,126,24,26,ink);mouse.rotation.x=Math.PI/2;mouse.scale.y=1.3;box(-248,-171,126,4,4,18,pink,0,true)}}
 }
 function part(id:string,x=0,y=0,z=0){
  group=new T.Group();group.name=id;group.position.set(x*split,y*split,z*split);root.add(group);
 }
 function material(color:number,light=false){
  return light?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:.33,roughness:.49});
 }
 function box(x:number,y:number,z:number,w:number,h:number,d:number,c=graphite,r=0,lit=false){
  const b=new T.Mesh(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),material(c,lit));
  b.position.set(x,y,z);group.add(b);return b;
 }
 function disc(x:number,y:number,z:number,r:number,d:number,c:number){
  const b=new T.Mesh(new T.CylinderGeometry(r,r,d,48),material(c));b.rotation.x=Math.PI/2;b.position.set(x,y,z);group.add(b);return b;
 }
 function label(text:string,x:number,y:number,z:number,width:number,h=11,color="#e8f1ff"){
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=80;
  const ctx=canvas.getContext("2d")!;ctx.fillStyle=color;ctx.textAlign="center";ctx.font="bold 58px Arial";ctx.fillText(text,256,61,505);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const mesh=new T.Mesh(new T.PlaneGeometry(width,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  mesh.position.set(x,y,z);group.add(mesh);
 }
 function cable(coords:number[][],radius=4,color=ink){
  const curve=new T.CatmullRomCurve3(coords.map(a=>new T.Vector3(...a)));
  group.add(new T.Mesh(new T.TubeGeometry(curve,32,radius,9,false),material(color)));
 }
 function fan(x:number,y:number,z:number,size:number,axis:"front"|"side"|"top",rgb:number){
  const parent=group;group=new T.Group();parent.add(group);group.position.set(x,y,z);
  if(axis==="front")group.rotation.y=Math.PI/2;
  if(axis==="top")group.rotation.x=Math.PI/2;
  group.scale.setScalar(size/100);
  box(0,0,-7,100,100,12,ink,5);
  const factory=(parent.name==="intake"&&p.case?.id==="case-air100")||
   (parent.name==="cooler"&&p.cooler?.id==="cool-aio360")||parent.name==="fans"||p.gpu?.id==="gpu-rtx-3050"&&parent.name==="gpu";
  const glowing=custom||lighting==="stock"&&factory;
  const hue=lighting==="ice"?0x44dfff:rgb===steel?pink:rgb;
  if(glowing){
   const pad=document.createElement("canvas");pad.width=pad.height=128;
   const ctx=pad.getContext("2d")!,grad=ctx.createRadialGradient(64,64,0,64,64,64);
   grad.addColorStop(0,"#fff0");grad.addColorStop(.48,"#ffffff30");grad.addColorStop(.60,"#ffffff99");grad.addColorStop(.68,"#ffffff22");grad.addColorStop(1,"#fff0");
   ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
   const halo=new T.Mesh(new T.PlaneGeometry(148,148),new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),color:hue,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));
   halo.position.z=8;group.add(halo);
  }
  const shape=new T.Shape();
  shape.moveTo(-6,10);shape.bezierCurveTo(-17,25,-13,38,-4,43);
  shape.quadraticCurveTo(9,44,14,39);shape.quadraticCurveTo(3,28,7,10);shape.closePath();
  for(let i=0;i<9;i++){
   const blade=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:1.4,bevelEnabled:false,curveSegments:6}),material(glowing?0xa8a5c0:0x41444a));
   blade.rotation.set(.15,.18,i*Math.PI*2/9,"ZXY");group.add(blade);
  }
  for(const z of [6,-14]){
   if(z<0)disc(0,0,-13,45,1,graphite);
   const ring=new T.Mesh(new T.TorusGeometry(44,1.8,8,64),material(glowing?hue:0x17181d,glowing));ring.position.z=z;group.add(ring);
   if(glowing){
    const glow=new T.Mesh(new T.RingGeometry(12,43,64),new T.MeshBasicMaterial({color:hue,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));glow.position.z=z;group.add(glow);
   }
  }
  disc(0,0,6,14,7,ink);disc(0,0,10,11,1,graphite);
  const brand=parent.name==="gpu"&&p.gpu?gpuDesign[p.gpu.id]?.split(" ")[0]:parent.name==="fans"?p.fans?.brand:parent.name==="cooler"?p.cooler?.brand:p.case?.brand;
  if(brand)label(brand.toUpperCase(),0,0,11,20,5);
  for(const a of [-44,44])for(const b of [-44,44])disc(a,b,1,2,2,steel);
  group=parent;
 }
 const chassis=p.case?.specs.case;
 const W=(chassis?.maxGpuLengthMm??370)+68,L=-W/2,R=W/2;
 const front=p.case?.id;
 const wood=front==="case-north";
 const count=chassis?.includedFans??0;
 if(!chassis){
  const outline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(W,440,215)),new T.LineBasicMaterial({color:0x798cab,transparent:true,opacity:.85}));
  root.add(outline);
 }else{
  part("case");
  const detailed=place(front!,0,-5,0,449,"x");
  if(!detailed){
  for(const x of [L+5,R-5])for(const z of [-102,102]){
   box(x,0,z,10,436,10,graphite,2);box(x*.88,-226,z*.82,36,16,29,ink,4);
  }
  box(0,0,-105,W,436,7,graphite,3);
  for(let j=0;j<9;j++)box(R-63,145-j*32,-99,46,19,3,ink,1);
  if(p.motherboard&&p.psu&&!focus)for(let i=0;i<5;i++)cable([[L+250,124+i*3,-60],[L+269,124+i*3,-45],[L+281,108+i*3,-57],[L+281,101+i*3,-98]],1.4);
  label(p.case!.brand.toUpperCase(),0,-213,110,61,9);
  if(front==="case-4000d")for(let i=0;i<4;i++)box(L+21+i*8,213,110,5,4,2,0xf3cf3e);
  if(wood)for(const a of [-1,1])for(const b of [-1,1])box(a*(W/2-26),-224,b*80,38,6,31,0xc29861);
  }
  if(custom||lighting==="stock"&&(p.fans||front==="case-air100"||p.cooler?.id==="cool-aio360")){
   for(const [px,py,c] of [[R-55,34,pink],[-50,158,ice]]){
    const led=new T.PointLight(lighting==="ice"?ice:c,23500,265,2);
    led.position.set(px,py,55);group.add(led);
   }
  }
  if(!detailed){
  box(0,-214,0,W,12,218,graphite,3);
  box(L+4,0,0,8,430,204,graphite);
  for(let i=0;i<8;i++)box(L-1,-105+i*13,-12,4,6,138,ink);
  for(let i=0;i<14;i++)box(L-1,66+i*9,33,3,5,111,ink);
  box(L-2,118,-62,5,137,48,steel);
  for(let i=0;i<7;i++)box(L-6,70+i*16,-61,7,8,27,ink);
  box(0,-122,0,W-12,6,204,graphite);
  box(0,-166,94,W-18,80,4,ink);
  for(let j=0;j<21;j++)box(R-26-j*7,-118,0,3,1,134,ink);
  for(let i=0;i<32;i++)box(R-21-i*4,-165,97,2,48,2,graphite);
  part("roof",0,95);
  box(0,215,0,W,10,218,graphite,3);
  for(let i=0;i<30;i++)box(-20,220.2,-82+i*5.6,W-95,1,3,ink);
  const power=disc(R-28,221,62,8,3,lighting==="off"?ink:ice);power.rotation.x=0;
  for(let i=0;i<3;i++)box(R-28,221,31-i*21,8,2,14,ink);
  part("front",105);
  for(let i=0;i< (wood?16:34);i++)box(R+2,0,-99+i*(wood?13.2:6),wood?3:.5,428,wood?7:1,wood?0xa87145:graphite);
  for(let i=0;i<54&&!wood;i++)box(R+2,-202+i*7.6,0,.6,.75,202,ink);
  for(const y of [-208,208])box(R,y,0,13,17,212,ink);
  part("glass",0,0,235);
  const glass=box(0,0,108,W-8,428,2,0xadcfff);
  Object.assign(glass.material,{transparent:true,opacity:.035,depthWrite:false});
  for(const x of [L+12,R-12])for(const y of [-201,201])disc(x,y,111,4,4,steel);
  }
  part("intake");
  const n=count===4?3:front==="case-4000d"?1:2;
  for(let i=0;i<n;i++)fan(detailed?173:R-18,42+(i-(n-1)/2)*(n===2?151:108),0,n===2?149:n===1?135:108,"front",pink);
  if(count>n)fan(L+29,113,24,95,"side",ice);
 }
 const x=L+132;
 if(p.motherboard){
  part("motherboard",0,0,-100);
  const height=p.motherboard.specs.motherboard?.formFactor==="ATX"?290:243;
  if(!place(preview.motherboard,x,36,-72,300,"x")){
  box(x,186-height/2,-86,240,height,8,0x222632);
  surface(p.motherboard.id,x,186-height/2,-81,240,height);
  for(let i=0;i<8;i++)box(x-86+i*22,26,-78,15,11,5,ink);
  box(x-94,109,-61,45,144,35,p.motherboard.id==="mb-b550m"?steel:graphite,3);
  for(let i=0;i<13;i++)box(x-93,65+i*7,-42,38,2,3,steel);
  for(let i=0;i<10;i++)box(x-53+i*9,148,-75,6,11,11,steel);
  box(x-13,110,-75,57,57,11,steel);
  const slots=p.motherboard.specs.motherboard?.memorySlots??4;
  for(let i=0;i<slots;i++){
   const sx=x+42+i*11;
   box(sx,107,-73,7,131,14,ink);
   for(const end of [42,172])box(sx,end,-65,8,5,9,steel);
  }
  for(const offset of [-1,1])for(const side of [-1,1]){
   const sx=x+offset*112,sy=186-height/2+side*(height/2-9);
   disc(sx,sy,-80,4,2,steel);box(sx,sy,-78,5,1,1,ink);
  }
  // Capacitors, power header and the coin cell sit above the printed board.
  for(let i=0;i<6;i++){
   const sx=x-54+i*10;
   disc(sx,158,-75,4,11,graphite);disc(sx,158,-69,3.8,1,steel);
  }
  disc(x+83,14,-76,12,7,ink);disc(x+83,14,-72,10,2,steel);
  box(x+105,108,-70,13,51,21,ink);
  for(let i=0;i<12;i++)box(x+105,86+i*4,-59,11,1,1,steel);
  for(let i=0;i<3;i++)box(x-12,5-i*27,-74,165,8,12,i?ink:steel);
  label(p.motherboard.brand,x-94,137,-39,38,10);
  }
 }
 if(p.cpu){
  part("cpu",0,10,88);
  if(!place(preview.cpu,x-13,110,-62,42,"x")){
  box(x-13,110,-63,48,48,8,0x25675a);box(x-13,110,-57,43,43,6,0xc3c5ca,2);
  if(p.cpu.specs.cpu?.socket==="AM5")for(const a of [-1,1])for(let j=0;j<3;j++)box(x-13+a*20,97+j*13,-54,5,5,2,ink);
  label(p.cpu.brand.toUpperCase(),x-13,121,-53,22,6,"#303337");
  label(p.cpu.name.replace(/AMD |Intel |Core /g,""),x-13,110,-53,41,8,"#182137");
  }
 }
 if(p.ram){
  part("ram",71,50,83);
  const ram=p.ram.specs.ram!;
  for(let i=0;i<(preview.ram?1:ram.modules);i++){
   const rx=x+42+(ram.modules===2&&(p.motherboard?.specs.motherboard?.memorySlots??4)>=4?1+i*2:i)*11;
   if(place(preview.ram||p.ram.id,rx,106,-52,132,"z",true,i))continue;
    box(rx,106,-52,9,127,ram.heightMm,graphite,2);
   if(p.ram.id==="ram-16-ddr4"){
    box(rx,106,-64,4,132,3,0xd8a52c);
    for(let side of [-1,1])box(rx+side*4,106,-52,1,126,24,0x191c22);
    box(rx,106,-35,8,90,1,0x393c44);
   }else surface(p.ram.id,rx+4.6,106,-52,126,ram.heightMm,"ram");
   box(rx,106,-51+ram.heightMm/2,6,120,3,custom?(lighting==="ice"?ice:pink):graphite,1,custom);
   for(let j=0;j<12;j++)box(rx,54+j*9,-52+ram.heightMm/2,8,3,4,graphite);
  }
 }
 if(p.storage){
  part("storage",0,-15,95);
  const nvme=p.storage.specs.storage!.kind==="nvme";
  const dx=nvme?x-3:R-79,dy=nvme?43:-158,dz=nvme?-69:98;
  if(!place(preview.storage,dx,dy,dz,82,"x")){
  if(p.storage.id.startsWith("ssd-nv3-")){
    box(dx,dy,dz,80,22,2,0x174b91);
    for(let i=0;i<12;i++)box(dx-40,dy-9+i*1.6,dz,5,1.1,2.1,0xd3ab59);
    box(dx,dy,dz+2,66,19,2,0xf4f6f8,1);
    label("Kingston   NV3",dx-6,dy+4,dz+3.2,44,7,"#151823");
    label(p.storage.specs.storage!.capacityGb+" GB",dx+19,dy-4,dz+3.2,21,5,"#143c71");
    for(let i=0;i<22;i++)box(dx-26+i*1.25,dy-4,dz+3.1,i%3?.45:.95,5,.1,ink);
    disc(dx+37,dy,dz+2,2.8,3,steel);
  }else{
  box(dx,dy,dz,nvme?92:99,nvme?20:63,6,ink,2);
  surface(p.storage.id,dx,dy,dz+4,nvme?92:99,nvme?20:63);
  }
  }
 }
 if(p.cooler){
  part("cooler",-110,93,190);
  const c=p.cooler.specs.cooler!;
  if(c.type==="aio"){
   disc(x-13,110,-23,35,58,ink);disc(x-13,110,7,31,5,custom?pink:steel);disc(x-13,110,11,28,5,graphite);
   label(p.cooler.brand,x-13,110,15,47,10);
   const n=(c.radiatorMm??240)/120;
   box(0,197,0,n*120,20,121,ink);
   for(let i=0;i<n;i++)fan((i-(n-1)/2)*119,177,0,113,"top",ice);
   for(const z of [0,13])cable([[x+15,110,z-10],[x+67,76,z+40],[111,115,z+49],[n*60-15,186,z+24]]);
  }else{
   const dual=p.cooler.id==="cool-pa120",size=dual?44:66;
   for(const off of dual?[-38,26]:[-10]){
    const cx=x-13+off;
    box(cx,110,8,size,110,c.heightMm-31,ink,2);
    for(let i=0;i<32;i++)box(cx,110,-50+i*4,size+1,112,1.5,dual?steel:0x44484e);
    box(cx,110,78,size+2,113,5,graphite,2);
    if(!dual)label(p.cooler.brand,cx,110,81,55,11);
    for(const edge of [-1,1])for(let j=0;j<5;j++)disc(cx+edge*(size/2-6),71+j*19,82,3,4,steel);
    fan(cx+size/2+15,110,15,109,"front",pink);
   }
   if(dual)surface(p.cooler.id,x-19,110,83,111,109);
   for(let i=0;i<5;i++)cable([[x-12,95+i*6,-52],[x-43,95+i*6,-65],[x-53,95+i*6,-43]],2.5,steel);
  }
 }
 if(p.gpu){
  part("gpu",0,-24,165);
  const length=p.gpu.specs.gpu!.lengthMm,m=L+11+length/2;
  const cardLength=({"gpu-rtx-4090":358,"gpu-rtx-5070":303,"gpu-rx-9070-xt":331} as Record<string,number>)[preview.gpu||p.gpu.id]??((preview.gpu||p.gpu.id)==="gpu-rtx-4060"?281:preview.gpu==="fe"?254:preview.gpu==="trio"?324:getProduct(preview.gpu)?.specs.gpu?.lengthMm??length);
  if(!place(preview.gpu,L+14+cardLength/2,-28,0,cardLength,"x")){
  box(m,-24,2,length,53,146,0x353943,5);
  box(m,-1,4,length-4,9,147,ink,2);
  for(let i=0;i<5;i++)box(m+length/2,-23,-43+i*23,3,26,10,ink,1);
  box(m-length/2,-25,0,4,65,146,steel,1);
  for(let j=0;j<4;j++)box(m-length/2-3,-25,-49+j*31,4,10,21,ink);
  const model=p.gpu.id,brand=gpuDesign[model]?.split(" ")[0]??p.gpu.brand;
  const silver=model==="gpu-rtx-4080-super"||model==="gpu-rx-7600";
  surface(model,m,4,2,length-5,142,"top");
  if(!surfaces.has(model))for(let i=0;i<15;i++)box(m+length/2-12-i*4,5,0,2,2,86,graphite).rotation.y=-.32;
  for(const dx of [-1,1])for(const dz of [-1,1])box(m+dx*(length/2-11),4,dz*62,5,2,5,steel);
  for(let i=0;i<30;i++)box(m+length/2-9-i*3,-27,76,2,27,3,steel);
  for(const side of [-1,1]){
   const sx=m+side*(length/2-9);
   disc(sx,-24,78,3,2,steel);box(sx,-24,79.1,4,.8,.4,ink);
  }
  box(m+length*.24,-7,77,20,12,6,ink,1);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(m+length*.24-7+i*4.5,-10+j*5,80,3,3,1,0x040506);
  const edge=p.gpu.brand==="AMD"?0xcf2c35:0xa3cb34;
  box(m,-24,76,length-5,48,3,silver?steel:ink,1);
  for(let i=0;i<22;i++)box(m+length/2-9-i*3,-23,78,1,28,2,steel);
  box(m-length/2+21,-25,78,6,26,2,edge);
  box(m,-5,78,length-12,2,3,custom?(lighting==="ice"?ice:pink):graphite,1,custom);
  label(brand.toUpperCase(),m-length/2+40,-25,79,39,14);
  label(p.gpu.brand==="AMD"?"RADEON":"GEFORCE RTX",m-4,-25,79,Math.min(95,length-140),15);
  const n=["gpu-gtx-1650","gpu-rtx-3050","gpu-rx-6600","gpu-rtx-3060","gpu-rtx-4060","gpu-rtx-4060-ti-16","gpu-rtx-4070-super","gpu-rx-7800-xt","gpu-rtx-4080-super","gpu-rtx-5070"].includes(model)?2:3;
  for(let i=0;i<n;i++)fan(m+(i-(n-1)/2)*length/n,-51,9,Math.min(89,length/n-4),"top",steel);
  }
  if(!preview.gpu&&!onlineViews[p.gpu.id]&&p.psu&&!focus)for(let i=0;i<4;i++)cable([[m+46+i*5,-16,75],[m+46+i*5,-38,96],[m+32+i*5,-95,87],[m+40+i*5,-134,47]],2);
 }
 if(p.psu){
  part("psu",0,-110,65);
  const u=p.psu.specs.psu!,cx=L+13+u.lengthMm/2;
  if(!place(preview.psu||p.psu.id,cx,-167,19,Math.max(150,u.lengthMm),"x")){
  box(cx,-167,19,u.lengthMm,80,158,0x20222b,3);
  if(surfaces.has(p.psu.id))surface(p.psu.id,cx,-167,100,u.lengthMm-2,79);
  else {
   box(cx,-167,99,u.lengthMm-8,65,1,ink);
   label(p.psu.brand.toUpperCase(),cx-18,-165,101,65,17);
   label(p.psu.name.split(" ").find(w=>/\d{3}/.test(w))||u.wattage+"W",cx+37,-166,101,42,14);
  }
 }
 }
 if(p.fans){
  part("fans",0,0,55);
  for(let i=0;i<p.fans.specs.fans!.count;i++){
   const top=p.cooler?.specs.cooler?.type!=="aio";
   if(place(preview.fans,(i-1)*112,top?190:-108,0,110,"x"))continue;
   fan((i-1)*112,top?190:-108,0,108,"top",p.fans.brand==="Arctic"?ice:pink);
  }
 }
 if(p.networking){
  part("networking",0,-35,85);
  if(p.networking.id==="net-tx50e"){box(L+69,-94,-21,115,8,90,0x276758);label("Wi-Fi 6",L+69,-94,25,55,9)}
  else {box(L-27,93,-64,54,22,24,ink);box(L-49,131,-64,8,90,8,steel)}
 }
}
export function mountPC(canvas:HTMLCanvasElement,onModels:(ids:string[])=>void,onFail:(id:string)=>void){
 const assets=new Map<string,T.Group>(),requested=new Set<string>();
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
 function request(id:string){
  if(!models[id]||requested.has(id))return;
  requested.add(id);
  loader.load(modelUrl(id),({scene:model})=>{
   if(!alive){destroy(model,true);return}
   if(id==="drives"||id==="kb-keychron-k8"){
    const skip:T.Object3D[]=[];
    model.traverse(o=>{if(o instanceof T.Mesh&&(id==="drives"?!["Object_10","Object_11","Object_12"].includes(o.name):o.name.includes("_misc_")))skip.push(o)});
    for(const o of skip){o.removeFromParent();if(o instanceof T.Mesh)o.geometry.dispose()}
   }
   model.traverse(o=>{
    if(!(o instanceof T.Mesh))return;
    o.userData.shared=true;
    const m=o.material as T.MeshStandardMaterial;
    if(id==="case-4000d"){
     if(m.name.startsWith("glass_mataer")){
      m.color.set(0x839aba);m.transparent=true;m.opacity=.06;m.depthWrite=false;m.side=T.FrontSide;
     }else if(!m.map){
      m.color.set(m.name.startsWith("plastic")?0x121419:0x22252b);
      m.roughness=.52;m.metalness=.24;
      if(m.name.includes("dust")){m.transparent=true;m.opacity=.45;m.depthWrite=false}
     }
    }
    if(id==="gpu-rtx-4060"&&m.name.startsWith("rgb_light")){m.emissive.set(0x6bdfff);m.emissiveIntensity=.6}
    if(id==="gpu-gtx-1650"){m.color.set(0x34363f);m.metalness=.35;m.roughness=.45}
    if(id==="kb-keychron-k8")m.emissiveIntensity=1.6;
    if(id==="ram-16-ddr5")m.side=T.DoubleSide;
    if(id==="mouse-g502"){m.color.set(0x30323a);m.roughness=.5}
   });
   if(id==="gpu-rtx-4090"){const detached:T.Mesh[]=[]; model.traverse(o=>{if(o instanceof T.Mesh){const x=new T.Box3().setFromObject(o,true).getCenter(new T.Vector3()).x;if(x<-.041||x>.058)detached.push(o)}});for(const o of detached)o.removeFromParent()}
   model.userData.bounds=new T.Box3().setFromObject(model,true);
   assets.set(id,model);if(!notifyFrame)notifyFrame=requestAnimationFrame(()=>{notifyFrame=0;if(alive)onModels([...assets.keys()])});
  },undefined,()=>{if(alive)onFail(id)});
 }
 const renderer=new T.WebGLRenderer({canvas,antialias:devicePixelRatio<1.5,alpha:true});
 const scene=new T.Scene();
 const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
 const reflection=pmrem.fromScene(room,.035,.1,100,{size:canvas.clientWidth<600?64:128});room.dispose();pmrem.dispose();
 scene.environment=reflection.texture;scene.environmentIntensity=.46;
 const camera=new T.PerspectiveCamera(31,1,1,5000);
 const rig=new T.Group();scene.add(rig,new T.HemisphereLight(0xe9efff,0xa7a0c9,1.7));
 for(const [x,y,z,color,intensity] of [[200,410,390,0xffffff,2.5],[-200,80,110,0xff99d6,1.3],[220,180,-280,0xb1cdff,2]]){
  const light=new T.DirectionalLight(color,intensity);light.position.set(x,y,z);scene.add(light);
 }
 const controls=new OrbitControls(camera,canvas);
 controls.enablePan=false;controls.minDistance=430;controls.maxDistance=2450;
 let alive=true,notifyFrame=0;
 // Share surfaces between rebuilds and combine pending redraws into one frame.
 const textures=new Map<string,T.Texture>();
 const textureLoader=new T.TextureLoader();
 let frame=0;
 function render(){
  if(!alive || frame) return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   if(alive)renderer.render(scene,camera);
  });
 }
 function textureFor(id:string){
  const existing=textures.get(id);
  if(existing)return existing;
  const texture=textureLoader.load("/surfaces/"+id+".webp",render);
  texture.userData.surface=true;
  textures.set(id,texture);
  return texture;
 }
 controls.addEventListener("change",render);
 function reset(){camera.position.set(560,380,925);controls.target.set(0,0,0);controls.update()}
 reset();
 const resize=new ResizeObserver(()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  renderer.setPixelRatio(Math.min(devicePixelRatio,w<600?1.25:1.75));renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.fov=31/Math.min(1,camera.aspect);camera.updateProjectionMatrix();render()
 });resize.observe(canvas);
 return {
  update(build:Build,open:boolean,lighting:Lighting,focus:string,preview:Record<string,string>){
   for(const [k,v] of Object.entries(build.components))if(v&&needsModel(k,build,focus,open,preview))request(preview[k]||v.productId);
   destroy(rig);rig.scale.setScalar(1);rig.position.set(0,0,0);
   assembly(rig,build,open&&!focus,lighting,textureFor,focus,assets,preview);rig.updateMatrixWorld(true);
   if(focus&&build.components[focus]){
    const bounds=new T.Box3();
    for(const child of rig.children){
     child.visible=child.name===focus||focus==="case"&&["glass","intake","roof","front"].includes(child.name);
     if(child.visible)bounds.expandByObject(child,true);
    }
    if(!bounds.isEmpty()){
     const size=bounds.getSize(new T.Vector3());
     const scale=(focus==="ram"?365:418)/Math.max(size.x,size.y,size.z);
     rig.scale.setScalar(scale);rig.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale);
    }
   }else{
    const desk=build.components.monitor||build.components.mouse||build.components.keyboard;
    rig.scale.setScalar((open ? .68 : 1)*(desk ? .65 : 1));rig.position.x=desk?110:0;
   }
   render();
  },
  reset,rotate(a:number){camera.position.applyAxisAngle(new T.Vector3(0,1,0),a);controls.update()},
  zoom(k:number){camera.position.multiplyScalar(k);controls.update()},
  dispose(){alive=false;cancelAnimationFrame(frame);cancelAnimationFrame(notifyFrame);for(const t of textures.values())t.dispose();textures.clear();reflection.dispose();resize.disconnect();controls.dispose();destroy(scene);for(const model of assets.values())destroy(model,true);assets.clear();renderer.dispose()}
 };
}
