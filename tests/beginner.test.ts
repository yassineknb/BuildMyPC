import assert from "node:assert/strict";
import { test } from "node:test";
import { findBudgetOption, generateSmartBuilds, screenFor, type SmartBuildInput } from "../src/lib/smart-build";
import { isSavedBuild, progressFor, makePartsList } from "../src/lib/build-view";
import { getProductsByCategory } from "../src/lib/catalog";
import { PRESET_BUILDS } from "../src/lib/sample-builds";
import { computePricing, resolveParts } from "../src/lib/pricing";
import { analyzeCompatibility } from "../src/lib/compatibility";

const defaults: SmartBuildInput = {budget:12000,useCase:"gaming-1080p",cpuBrand:"any",gpuBrand:"any",mode:"new",includePeripherals:true,resolution:"1080p"};

test("A low budget offers a complete, reproducible alternative with all requested extras",()=>{
  const request={...defaults,budget:4000};
  assert.equal(generateSmartBuilds(request).configs.length,0);
  const option=findBudgetOption(request);
  assert.ok(option);
  assert.equal(request.budget,4000);
  const result=generateSmartBuilds(option).configs[0];
  assert.ok(result && result.total<=option.budget);
  const {components}=result;
  assert.ok(components.keyboard && components.mouse && components.monitor);
  const progress=progressFor({...PRESET_BUILDS[0],components});
  assert.equal(progress.chosen,8);
  assert.equal(progress.required,8);
  assert.ok(progress.extras>=3);
  assert.equal(progress.next,undefined);
});

test("Every suggestion stays compatible and keeps its price through review",()=>{
  for (const mode of ["hybrid","new"] as const) {
    const result=generateSmartBuilds({...defaults,mode});
    assert.ok(result.configs.length);
    for(const {components,total} of result.configs) {
      assert.equal(computePricing(components,mode,{}).total,total);
      assert.equal(makePartsList(components).reduce((sum,r)=>sum+(r.price??0),0),total);
      assert.ok(total<=defaults.budget);
      assert.notEqual(analyzeCompatibility(resolveParts(components)).status,"incompatible");
    }
  }
});

test("Screen defaults follow the use case and missing peripherals cannot be silently omitted",()=>{
  for (const [useCase,width] of [["gaming-1080p","1920"],["gaming-1440p","2560"],["gaming-4k","3840"]] as const){
    const resolution=screenFor(useCase);
    const result=generateSmartBuilds({...defaults,budget:60000,useCase,resolution});
    assert.ok(result.configs.length);
    for(const config of result.configs) assert.ok(resolveParts(config.components).monitor?.specs.monitor?.resolution.startsWith(width));
  }
  const overrides=Object.fromEntries(getProductsByCategory("keyboard").map(p=>[p.id,{productId:p.id,newPrice:null,status:"pending" as const,verifiedAt:""}]));
  assert.equal(generateSmartBuilds({...defaults,overrides}).configs.length,0);
  assert.ok(generateSmartBuilds({...defaults,overrides,includePeripherals:false}).configs.length);
});

test("Opening a saved build leaves it clean and editing it requires saving again",()=>{
  const saved=PRESET_BUILDS[0];
  const current={...saved,updatedAt:"2027-01-01",components:{...saved.components}};
  assert.ok(isSavedBuild(current,[saved]));
  assert.equal(isSavedBuild({...current,name:"Another PC"},[saved]),false);
  assert.equal(isSavedBuild({...current,budget:30000},[saved]),false);
  delete current.components.cpu;
  assert.equal(isSavedBuild(current,[saved]),false);
  assert.equal(progressFor(current).next,"cpu");
});


test("Starting fresh clears the old budget, purpose and name, and keeps saved PCs",async()=>{
  const { useBuildStore }=await import("../src/lib/store");
  const previous=useBuildStore.getState();
  try {
    previous.loadBuild(PRESET_BUILDS[0]);
    const id=useBuildStore.getState().saveCurrent("PC for study");
    useBuildStore.getState().resetBuild();
    const {current,savedBuilds}=useBuildStore.getState();
    assert.notEqual(current.id,id);
    assert.notEqual(current.name,"PC for study");
    assert.equal(current.budget,null);
    assert.equal(current.useCase,null);
    assert.deepEqual(current.components,{});
    assert.equal(savedBuilds.find(b=>b.id===id)?.name,"PC for study");
  } finally { useBuildStore.setState(previous,true); }
});
