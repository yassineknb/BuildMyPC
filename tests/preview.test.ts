import { test } from "node:test";
import assert from "node:assert/strict";
import { needsModel } from "../src/lib/preview";
import { fixtureBuild } from "./helpers";

test("A cooler hides the CPU until inspection, separation or a sample swap",()=>{
  const build = fixtureBuild();
  assert.ok(build.components.cooler);
  assert.equal(needsModel("cpu",build,"",false,{}),false);
  assert.equal(needsModel("cpu",build,"cpu",false,{}),true);
  assert.equal(needsModel("cpu",build,"",true,{}),true);
  assert.equal(needsModel("cpu",build,"",false,{cpu:"cpu-r5-5600"}),true);
  assert.equal(needsModel("case",build,"",false,{}),true);
  assert.equal(needsModel("case",build,"cpu",false,{}),false);
  assert.equal(needsModel("cpu",{...build,components:{...build.components,cooler:undefined}},"",false,{}),true);
});
