import type {Build} from "./types";

// The cooler covers the CPU in an assembled PC. The labelled shape is already
// in the scene, so fetch the detailed model only when it can be seen.
export function needsModel(key:string, build:Build, focus:string, separated:boolean, samples:Record<string,string>) {
  if (focus) return key === focus;
  if (key === "cpu" && build.components.cooler && !separated && !samples.cpu) return false;
  return true;
}
