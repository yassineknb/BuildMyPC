import versions from "./model-versions.json";
import downloads from "./downloads.json";
export const models:Record<string,{title:string,author:string,id:string,license:string}>={
 ...downloads,

 "trio": {
  "title": "MSI RTX 3080 Gaming X Trio",
  "author": "M E U",
  "id": "e5356746dcec48f9868164bb9674ab9a",
  "license": "by"
 },
 "fe": {
  "title": "GeForce RTX 3070",
  "author": "DatSketch",
  "id": "29da4e10eb6c427cb72f3ebdf822f89e",
  "license": "by"
 },
 "b550": {
  "title": "ASUS B550 Gaming ATX",
  "author": "Lopllll",
  "id": "55426c57d1d04cc29d3a0031e91a649a",
  "license": "by"
 },
 "ace": {
  "title": "MSI MEG Z590 ACE Gold",
  "author": "dormenevamarta",
  "id": "7a0057a17f404cb296035c3adcd130f9",
  "license": "by"
 },
 "ryzen": {
  "title": "Ryzen 5 3600",
  "author": "Temoor",
  "id": "a765084a6afd41198cbd8921be8c66a5",
  "license": "by"
 },
 "drives": {
  "title": "M.2 SSD",
  "author": "Vivien Deroche",
  "id": "bdd5fd67a7674359ab8648204b5c0575",
  "license": "by"
 },
 "uni": {
  "title": "Lian Li UNI FAN SL120",
  "author": "DIEKO",
  "id": "5abd0d8e89ea4241b7216f4b6d5a2ca4",
  "license": "by"
 }
,
 "case-4000d":{title:"Corsair 4000D Airflow",author:"Kirigami",id:"34df3ba96cf94e71accdb5779c4b8694",license:"by"},
 "ram-16-ddr4":{title:"Corsair Vengeance LPX 16GB",author:"Nauber Milicio",id:"4174c0d5b63548cbbc8956c0fe3ef263",license:"by-nc"},
 "mouse-g502":{title:"Logitech G502",author:"ElWarrior398",id:"7c42e07b31dc42ceb0b35aaff47a86fd",license:"by"}
};

export const onlineViews:Record<string,string>={
  "gpu-rtx-4090": "689ed7f461a44066a7e08c151000740a",
  "gpu-rtx-5070": "732fd2bb31404894a220904526d13c03",
  "gpu-rx-9070-xt": "6bc391649f5849e5b297bd341ac93b33",
  "cpu-r7-5700x3d": "f65c7a88018c4e9ab9de319558f75e32",
  "cpu-i7-14700k": "bdb2c7ecb9c747248a6d961795bf0d2e",
  "cpu-i5-12400f": "ad8a458fa799483b92d119018f6505f1",
  "cpu-r5-5600": "211aafa88224480fb03672239e5b5189",
  "cpu-r5-7600": "a05c2732e0b847c2967e2c9282abd5f9",
  "cpu-r9-7950x": "9b02d0e6781646079ea0859616e324c2",
  "cpu-r7-7800x3d": "209c4aada00e4b1790d8d274bac98779",
  "gpu-rtx-4060": "678061e3fa9745af8e32c26437344e47",
  "gpu-rtx-4060-ti-16": "7b21ff19fde14287a76bfdd714c7b9e1",
  "gpu-gtx-1650": "9feed77d8238467f951bd50aa1a13829",
  "kb-keychron-k8": "b00c531f3d8f4fd39c636eae56f23c0f",
  "ssd-990pro-1tb": "41b7bfda7eab40f8b13330913fd66fc2",
  "psu-rm1000e": "754329143d244276a5761c4773365bc4",
  "ram-16-ddr5": "2a7a6efdcb294829b26fb9503a90e572"
};

export function modelUrl(id:string) {
  return "/models/fast/"+id+".glb?v="+versions[id as keyof typeof versions];
}
