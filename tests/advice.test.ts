import assert from "node:assert/strict";
import {test} from "node:test";
import {nextDecision} from "../src/lib/advice";
import {fixtureBuild,fixtureComponents,fixtureParts,must,selection} from "./helpers";
import {calculatePower,recommendedPsu} from "../src/lib/compatibility";
import {market,stockRank} from "../src/lib/market";
test("empty builds, cases and external screens do not draw PSU power",()=>{
 assert.equal(calculatePower({}),0);
 assert.equal(recommendedPsu({case:fixtureParts().case}),0);
 assert.equal(calculatePower({monitor:must("gpu-rtx-4060")}),0);
});
test("the guide leads from CPU through to review",()=>{
 assert.equal(nextDecision(fixtureBuild({components:{}})).category,"cpu");
 assert.equal(nextDecision(fixtureBuild({components:{cpu:selection("cpu-i5-12400f")}})).category,"motherboard");
 assert.equal(nextDecision(fixtureBuild()).completed,8);
 assert.equal(nextDecision(fixtureBuild()).category,undefined);
});
test("the guide offers a repair for a socket mismatch",()=>{
 const components={...fixtureComponents(),motherboard:selection("mb-b650m")};
 const d=nextDecision(fixtureBuild({components}));
 assert.ok(d.issue);assert.ok(d.swap);
 const fix=d.swap;
 const next=nextDecision(fixtureBuild({components:{...components,[fix.category]:selection(fix.id,fix.condition)}}));
 assert.notEqual(next.issue?.id,d.issue.id);
});
test("stock is condition specific",()=>{
 for(const [id,offers] of Object.entries(market))for(const condition of ["used","new"] as const){
 const available=offers.some(o=>o.condition===condition&&o.stock==="InStock");
 assert.equal(stockRank(id,condition)===0,available,id);
 }
});
import {generateSmartBuilds} from "../src/lib/smart-build";
import {analyzeCompatibility} from "../src/lib/compatibility";
test("a 12th generation processor does not trigger a 14th generation warning",()=>{
 assert.ok(!analyzeCompatibility(fixtureParts()).issues.some(i=>i.code==="bios_check"));
});
test("a beginner receives a complete SSD build under 12000 MAD",()=>{
 const r=generateSmartBuilds({budget:12000,useCase:"gaming-1080p",mode:"new",cpuBrand:"any",gpuBrand:"any",resolution:"1080p",includePeripherals:false});
 assert.ok(r.configs.length);
 for(const c of r.configs){
 assert.ok(c.total<=12000);
 assert.notEqual(must(c.components.storage!.productId).specs.storage?.kind,"hdd");
 assert.equal(nextDecision(fixtureBuild({components:c.components})).completed,8);
 }
});
