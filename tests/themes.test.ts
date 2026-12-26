import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const css=readFileSync("src/app/themes.css","utf8");
function palette(name:string) {
 const block=css.split('html[data-theme="'+name+'"] {')[1].split('}')[0];
 return Object.fromEntries(Array.from(block.matchAll(/--([\w-]+):\s*(#[a-f0-9]{3,8});/gi),m=>[m[1],m[2]]));
}
function composite(bg:string,base:string){
 if(bg.length!==9)return bg;
 const alpha=parseInt(bg.slice(7),16)/255;
 return "#"+[1,3,5].map(i=>Math.round(parseInt(bg.slice(i,i+2),16)*alpha+parseInt(base.slice(i,i+2),16)*(1-alpha)).toString(16).padStart(2,"0")).join("");
}
function luminance(hex:string){
 const digits=hex.length===4?hex.slice(1).split("").map(c=>c+c).join(""):hex.slice(1);
 return [0.2126,0.7152,0.0722].reduce((total,weight,i)=>{
  const channel=parseInt(digits.slice(2*i,2*i+2),16)/255;
  return total+weight*(channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4);
 },0)
}
function readable(fg:string,bg:string){
 const [lo,hi]=[luminance(fg),luminance(bg)].sort((a,b)=>a-b);
 const ratio=(hi+.05)/(lo+.05);
 assert.ok(ratio>=4.5,fg+" on "+bg+" has contrast "+ratio.toFixed(2));
}
for (const theme of ["dark","light"]){
 const colors=palette(theme);
 test(theme+" text, links and controls stay legible on page, panel and form backgrounds",()=>{
  for(const bg of ["background","surface","elevated"]){
   for(const fg of ["text","muted","subtle","primary-text","info","success","warning","error"])readable(colors[fg],colors[bg]);
  }
  readable("#ffffff",colors.primary);
 });
 test(theme+" status badges and active controls have contrasting text",()=>{
  for(const name of ["success","warning","error","primary","secondary"])
   readable(colors[name==="primary"?"primary-text":name],composite(colors[name+"-soft"],colors.surface));
 });
}
