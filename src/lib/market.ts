import type {PriceInfo} from "./types";
export interface Offer {liveAt?:string;checkedAt?:string;checkedOn?:string;url:string;price:number;condition:"new"|"used";stock:"InStock"|"Order"|"Unknown"|"OutOfStock";title:string}
export const checked="2026-12-24";
export const market:Record<string,Offer[]> = {
  "cpu-i3-14100f": [
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-1700/core-i3-14100f-47-ghz-socket-1700/",
      "price": 1700,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Core i3-14100F 4,7 GHz Socket 1700",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:40.276Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/7075-intel-core-i3-14100f-jusqua-47-ghz.html",
      "price": 1769,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i3-14100F (jusqu'à 4.7 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:35.501Z"
    }
  ],
  "cpu-i5-12400f": [
    {
      "url": "https://pcgamercasa.ma/processeurs/2216-intel-core-i5-12400f-25-ghz-44-ghz-Pc-Gamer-Maroc-Casa.html",
      "price": 1450,
      "condition": "new",
      "stock": "InStock",
      "title": "Intel Core i5-12400F (2.5 GHz / 4.4 GHz) TRAY",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:35.777Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/4703-intel-core-i5-12400f-25-ghz-44-ghz.html",
      "price": 1599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i5 12400F (2.5 GHz / 4.4 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:06.106Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/7285-intel-core-i5-12400f-25-ghz-44-ghz-tray.html",
      "price": 1599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i5 12400F (2.5 GHz / 4.4 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:07.906Z"
    }
  ],
  "cpu-i5-14400f": [
    {
      "title": "INTEL CORE I5 14400F 4.7GHz USED",
      "price": 1699,
      "stock": "InStock",
      "url": "https://elitegear.ma/product/intel-core-i5-14400f-4-7ghz-used",
      "condition": "used",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:41.018Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/9655-intel-core-i5-14400f-jusqu-a-47-ghz-tray.html",
      "price": 1899,
      "condition": "new",
      "stock": "InStock",
      "title": "Intel Core i5 14400F (jusqu'à 4.7 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:09.672Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/6935-intel-core-i5-14400f-jusqua-47-ghz.html",
      "price": 1899,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i5 14400F (jusqu'à 4.7 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:11.352Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-1700/intel-core-i5-14400f-jusqua-4-7-ghz/",
      "price": 2800,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i5-14400F (jusqu'à 4.7 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:06.123Z"
    }
  ],
  "cpu-i5-14600kf": [
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-1700/intel-core-i5-14600kf-3-5-ghz-5-3-ghz/",
      "price": 2799,
      "condition": "new",
      "stock": "InStock",
      "title": "Intel Core i5 14600KF (3.5 GHz / 5.3 GHz) BOX",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:07.647Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/8846-intel-core-i5-14600kf-35-ghz-53-ghz-tray.html",
      "price": 2999,
      "condition": "new",
      "stock": "InStock",
      "title": "Intel Core i5 14600KF (3.5 GHz / 5.3 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:13.955Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/5966-intel-core-i5-14600kf-35-ghz-53-ghz.html",
      "price": 3999,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i5 14600KF (3.5 GHz / 5.3 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:16.121Z"
    }
  ],
  "cpu-i7-14700k": [
    {
      "url": "https://www.ultrapc.ma/socket-1700/6027-intel-core-i7-14700k-34-ghz-56-ghz.html",
      "price": 4999,
      "condition": "new",
      "stock": "InStock",
      "title": "Intel Core i7 14700K (3.4 GHz / 5.6 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:17.804Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-1700/7217-intel-core-i7-14700k-34-ghz-56-ghz-tray.html",
      "price": 4190,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i7 14700K (3.4 GHz / 5.6 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:19.487Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-1700/intel-core-i7-14700k-3-4-ghz-5-6-ghz/",
      "price": 4800,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Intel Core i7-14700K (3.4 GHz / 5.6 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:09.322Z"
    }
  ],
  "cpu-r5-5600": [
    {
      "url": "https://pcgamercasa.ma/processeurs/3232-amd-ryzen-5-5600-35-ghz-44-ghz-tray-pc-maroc-gamer-casablanca.html",
      "price": 1349,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 5600  (3.5 GHz / 4.4 GHz) tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:06.380Z"
    },
    {
      "url": "https://sltechspace.ma/product/amd-ryzen-5-5600-3-5-ghz-4-4-ghz-tray/",
      "price": 1349,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 5600 (3.5 GHz / 4.4 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:35:40.380Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am4/5067-amd-ryzen-5-5600-35-ghz-44-ghz-tray.html",
      "price": 1449,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 5600 (3.5 GHz / 4.4 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:23.502Z"
    },
    {
      "url": "https://espacegamers.ma/product/amd-ryzen-5-5600-3-5-ghz-4-4-ghz-tray/",
      "price": 1449,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 5600 (3.5 GHz / 4.4 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:40.127Z"
    },
    {
      "url": "https://mastergaming.ma/produit/amd-ryzen-5-5600-3-5-ghz-4-4-ghz-tray",
      "price": 1449,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 5600 (3.5 GHz / 4.4 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:35:40.420Z"
    },
    {
      "url": "https://nextlevelpc.ma/processeur/70270-amd-ryzen-5-5600-3-5-ghz-4-4-ghz-tray.html",
      "price": 1449,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 5600 (3.5 GHz / 4.4 GHz) Tray Processeur 6-Core 12-Threads socket AM4 GameCache 35 Mo 7 nm TDP 65W (version Tray sans ventilateur)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:35:45.921Z"
    },
    {
      "url": "https://buyit.ma/produit/amd-ryzen-5-5600-3-5-ghz-4-4-ghz-tray",
      "price": 1449,
      "condition": "new",
      "stock": "Unknown",
      "title": "AMD Ryzen 5 5600 (3.5 GHz / 4.4 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:35:40.281Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am4/4959-amd-ryzen-5-5600-wraith-stealth-35-ghz-44-ghz-box.html",
      "price": 1499,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 5 5600 Wraith Stealth (3.5 GHz / 4.4 GHz) BOX",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:30.217Z"
    }
  ],
  "cpu-r5-7600": [
    {
      "url": "https://www.ultrapc.ma/socket-am5/7612-amd-ryzen-5-7600-38-ghz-51-ghz-tray.html",
      "price": 2199,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 7600 (3.8 GHz / 5.1 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:35.834Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am5/5228-amd-ryzen-5-7600-wraith-stealth-38-ghz-51-ghz.html",
      "price": 2399,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 5 7600 Wraith Stealth (3.8 GHz / 5.1 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:38.574Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-am5/amd-ryzen-5-7600-3-8-ghz-5-1-ghz-socket-am5/",
      "price": 2900,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 5 7600 (3.8 GHz / 5.1 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:11.648Z"
    }
  ],
  "cpu-r7-5700x3d": [
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-am4/amd-ryzen-7-5700x3d-tray/",
      "price": 2550,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 7 5700X3D (3.0 GHz / 4.1 GHz) TRAY",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:13.928Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am4/7611-amd-ryzen-7-5700x3d-30-ghz-41-ghz-tray.html",
      "price": 2599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 7 5700X3D (3.0 GHz / 4.1 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:40.816Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am4/7580-amd-ryzen-7-5700x3d-30-ghz-41-ghz.html",
      "price": 2899,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 7 5700X3D (3.0 GHz / 4.1 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:44.166Z"
    }
  ],
  "cpu-r7-7800x3d": [
    {
      "url": "https://www.ultrapc.ma/socket-am5/9668-amd-ryzen-7-7800x3d-42-ghz-50-ghz-tray.html",
      "price": 3599,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 7 7800X3D (4.2 GHz / 5.0 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:46.748Z"
    },
    {
      "url": "https://espacegamers.ma/product/amd-ryzen-7-7800x3d-4-2-ghz-5-0-ghz-tray/",
      "price": 3699,
      "condition": "new",
      "stock": "InStock",
      "title": "AMD Ryzen 7 7800X3D (4.2 GHz / 5.0 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:05.913Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-am5/amd-ryzen-7-7800x3d-4-2-ghz-5-0-ghz-tray/",
      "price": 3999,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 7 7800X3D (4.2 GHz / 5.0 GHz) TRAY",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:15.794Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am5/5405-amd-ryzen-7-7800x3d-42-ghz-50-ghz.html",
      "price": 5399,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 7 7800X3D (4.2 GHz / 5.0 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:49.132Z"
    },
    {
      "url": "https://www.ultrapc.ma/socket-am5/7613-amd-ryzen-7-7800x3d-42-ghz-50-ghz-tray.html",
      "price": 5699,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 7 7800X3D (4.2 GHz / 5.0 GHz) Tray",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:51.648Z"
    }
  ],
  "cpu-r9-7950x": [
    {
      "url": "https://www.ultrapc.ma/socket-am5/4999-amd-ryzen-9-7950x-45-ghz-57-ghz.html",
      "price": 6199,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 9 7950X (4.5 GHz / 5.7 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:54.298Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/processeurs/processeurs-socket-am5/amd-ryzen-9-7950x-4-5-ghz-5-7-ghz/",
      "price": 6950,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AMD Ryzen 9 7950X (4.5 GHz / 5.7 GHz)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:17.487Z"
    }
  ],
  "gpu-gtx-1650": [
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/graphique-inno3d-geforce-gtx-1650-twin-x2-4gb-gddr6/",
      "price": 1750,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Graphique INNO3D GeForce GTX 1650 Twin X2 4GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:19.737Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/4275-palit-geforce-gtx-1650-gp-4gb-gddr6.html",
      "price": 2399,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Palit GeForce GTX 1650 GP 4GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:56.864Z"
    }
  ],
  "gpu-rtx-3050": [
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/msi-geforce-rtx-3050-ventus-2x-xs-8g-oc/",
      "price": 2700,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 3050 VENTUS 2X XS 8G OC",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:23.653Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/4968-kfa2-geforce-rtx-3050-ex-8gb-gddr6.html",
      "price": 4390,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "KFA2 GeForce RTX 3050 EX 8GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:59.047Z"
    }
  ],
  "gpu-rx-6600": [
    {
      "url": "https://gametech.ma/products/sapphire-pulse-radeon-rx-6600-8go-gddr6-occasion-garantie-3-mois",
      "price": 2599,
      "condition": "used",
      "stock": "InStock",
      "title": "Sapphire PULSE Radeon RX 6600 8Go GDDR6 ( occasion garantie 3 mois )",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:40.994Z"
    },
    {
      "title": "Asus Radeon RX 6600 Dual V2 8GB GDDR6 USED",
      "price": 2049,
      "stock": "OutOfStock",
      "url": "https://casaconfig.ma/pc-gamer/maroc/asus-radeon-rx-6600-dual-v2-8gb-gddr6-used/",
      "condition": "used",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:47.228Z"
    },
    {
      "title": "MSI Radeon RX 6600 MECH 2X 8GB GDDR6 USED",
      "price": 2049,
      "stock": "OutOfStock",
      "url": "https://casaconfig.ma/pc-gamer/maroc/msi-radeon-rx-6600-mech-2x-8gb-gddr6-used/",
      "condition": "used",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:19.721Z"
    },
    {
      "title": "Sapphire PULSE Radeon RX 6600 8Go GDDR6 USED",
      "price": 2490,
      "stock": "OutOfStock",
      "url": "https://casaconfig.ma/pc-gamer/maroc/sapphire-pulse-radeon-rx-6600-8go-gddr6-used/",
      "condition": "used",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:22.753Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/amd/xfx-speedster-swft-210-radeon-rx-6600/",
      "price": 2800,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "XFX Speedster SWFT 210 Radeon RX 6600",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:35.491Z"
    },
    {
      "url": "https://www.ultrapc.ma/amd/5667-msi-radeon-rx-6600-mech-2x-8go-gddr6.html",
      "price": 2990,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI Radeon RX 6600 MECH 2X 8Go GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:01.345Z"
    }
  ],
  "gpu-rtx-3060": [
    {
      "url": "https://casaconfig.ma/pc-gamer/maroc/palit-geforce-rtx-3060-dual-12gb-gddr6-occasion/",
      "price": 2749,
      "condition": "used",
      "stock": "OutOfStock",
      "title": "Palit GeForce RTX 3060 Dual 12GB GDDR6 ( OCCASION )",
      "checkedOn": "2026-12-25"
    },
    {
      "title": "ASUS GeForce RTX 3060 Dual OC V2 12GB ( OCCASION )",
      "price": 2749,
      "stock": "OutOfStock",
      "url": "https://casaconfig.ma/pc-gamer/maroc/asus-geforce-rtx-3060-dual-oc-v2-12gb-occasion/",
      "condition": "used",
      "checkedOn": "2026-12-25"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/palit-geforce-rtx-3060-dual-12gb-gddr6/",
      "price": 3400,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Palit GeForce RTX 3060 Dual 12GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:37.458Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/8896-inno3d-geforce-rtx-3060-twin-x2-12gb-gddr6.html",
      "price": 3499,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "INNO3D GeForce RTX 3060 TWIN X2 12GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:03.687Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/msi-geforce-rtx-3060-ventus-2x-12g-oc/",
      "price": 3700,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 3060 VENTUS 2X 12G OC",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:39.587Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/gigabyte-nvidia-geforce-rtx-3060-eagle-oc-12gb-gddr6-occasion/",
      "price": 3800,
      "condition": "used",
      "stock": "Unknown",
      "title": "GIGABYTE NVIDIA GeForce RTX 3060 EAGLE OC 12GB GDDR6 (OCCASION)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:42.100Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/4210-palit-geforce-rtx-3060-dual-12gb-gddr6.html",
      "price": 5490,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Palit GeForce RTX 3060 Dual 12GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:06.255Z"
    }
  ],
  "gpu-rtx-4060": [
    {
      "url": "https://lqitha.ma/fr/p/19vzfxeb-colorful-geforce-rtx-4060-8gb-gddr6-used-without-box",
      "price": 2999,
      "condition": "used",
      "stock": "Unknown",
      "title": "Colorful RTX 4060 8GB · Used without box"
    },
    {
      "url": "https://myordi.ma/product/zotac-gaming-geforce-rtx-4060-8gb-twin-edge-oc/",
      "price": 3890,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ZOTAC GAMING GeForce RTX 4060 8GB Twin Edge OC | D40600H-10M",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:50.802Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/geforce-rtx-4060-aero/",
      "price": 4200,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Gigabyte GeForce RTX 4060 AERO OC 8G",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:45.015Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/gigabyte-geforce-rtx-4060-eagle-oc-ice-8g/",
      "price": 4300,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Gigabyte GeForce RTX 4060 EAGLE OC ICE 8G",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:46.766Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/5592-asus-geforce-rtx-4060-dual-8go-gddr6.html",
      "price": 4399,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ASUS GeForce RTX 4060 Dual 8Go GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:08.645Z"
    }
  ],
  "gpu-rx-7600": [
    {
      "url": "https://www.ultrapc.ma/amd/8894-gigabyte-amd-radeon-rx-7600-gaming-oc-8gb-gddr6.html",
      "price": 3699,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Gigabyte AMD Radeon RX 7600 Gaming OC 8GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:11.562Z"
    },
    {
      "url": "https://www.workstation.ma/produit/amd-radeon-rx-7600/",
      "price": 4490,
      "condition": "new",
      "stock": "Unknown",
      "title": "ACER PREDATOR BIFROST RADEON RX 7600 OC 8 Go Carte Graphique AMD",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:49.728Z"
    },
    {
      "url": "https://pcstore.ma/produit/xfx-rx-7600-speedster-swft-210-8gb-pcstorema/",
      "price": 5399,
      "condition": "new",
      "stock": "InStock",
      "title": "XFX RX 7600 Speedster SWFT 210 8GB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:52.531Z"
    }
  ],
  "gpu-rtx-4060-ti-16": [
    {
      "url": "https://www.ultrapc.ma/nvidia/8191-zotac-geforce-rtx-4060-ti-twin-edge-16gb-gddr6.html",
      "price": 5999,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ZOTAC GeForce RTX 4060 Ti Twin Edge 16GB GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:14.495Z"
    }
  ],
  "gpu-rtx-4070-super": [
    {
      "url": "https://elitegear.ma/product/msi-geforce-rtx-4070-super-gaming-x-slim-oc-12gb-used-tray",
      "price": 9999,
      "condition": "used",
      "stock": "InStock",
      "title": "MSI GeForce RTX 4070 SUPER GAMING X SLIM OC | 12GB | USED TRAY",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:06.089Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/msi-geforce-rtx-4070-super-ventus-2x-oc-12-go-gddr6x-dlss3-2/",
      "price": 6999,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 4070 SUPER VENTUS 2X OC 12 Go GDDR6X DLSS3",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:48.823Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/msi-geforce-rtx-4070-super-ventus-2x-oc-12-go-gddr6x-dlss3/",
      "price": 9900,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 4070 SUPER VENTUS 2X OC 12 Go GDDR6X DLSS3",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:50.821Z"
    }
  ],
  "gpu-rx-7800-xt": [
    {
      "url": "https://www.ultrapc.ma/amd/8525-sapphire-pulse-amd-radeon-rx-7800-xt-16gb.html",
      "price": 6599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Sapphire PULSE AMD Radeon RX 7800 XT 16GB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:17.010Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/amd/sapphire-pure-amd-radeon-rx-7800-xt-gaming-oc-16gb/",
      "price": 7000,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Sapphire PURE AMD Radeon RX 7800 XT GAMING OC 16GB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:52.863Z"
    }
  ],
  "gpu-rtx-4070-ti-super": [
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/gigabyte-geforce-rtx-4070-ti-super-eagle-oc-16gb-gddr6x-dlss3/",
      "price": 11000,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Gigabyte GeForce RTX 4070 Ti SUPER EAGLE OC 16GB GDDR6X DLSS3",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:54.831Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/7988-asus-tuf-gaming-geforce-rtx-4070-ti-super-16gb.html",
      "price": 12199,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ASUS TUF Gaming GeForce RTX 4070 Ti SUPER 16GB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:18.984Z"
    }
  ],
  "gpu-rtx-4080-super": [
    {
      "url": "https://www.ultrapc.ma/nvidia/7404-msi-geforce-rtx-4080-super-16g-expert.html",
      "price": 13499,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 4080 SUPER 16G EXPERT",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:20.850Z"
    }
  ],
  "gpu-rx-9070-xt": [
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/amd/powercolor-reaper-amd-radeon-rx-9070-xt-16go-gddr6/",
      "price": 8400,
      "condition": "new",
      "stock": "Unknown",
      "title": "POWERCOLOR Reaper AMD Radeon RX 9070 XT 16GO GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:57.895Z"
    },
    {
      "url": "https://www.ultrapc.ma/amd/11060-xfx-amd-radeon-rx-9070-xt-swift-triple-fan-gaming-edition-16go-gddr6.html",
      "price": 8990,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "XFX AMD Radeon RX 9070 XT Swift Triple Fan Gaming Edition 16Go GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:22.907Z"
    },
    {
      "url": "https://www.ultrapc.ma/amd/9789-gigabyte-radeon-rx-9070-xt-gaming-oc-16go-gddr6.html",
      "price": 9399,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Gigabyte Radeon RX 9070 XT GAMING OC 16Go GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:25.210Z"
    },
    {
      "url": "https://www.ultrapc.ma/amd/11061-xfx-amd-radeon-rx-9070xt-mercury-oc-gaming-edition-16go-gddr6.html",
      "price": 9490,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "XFX AMD Radeon RX 9070XT Mercury OC Gaming Edition 16Go GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:27.110Z"
    },
    {
      "url": "https://www.ultrapc.ma/amd/10300-asrock-amd-radeon-rx-9070-xt-steel-legend-16go-gddr6.html",
      "price": 9599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ASRock AMD Radeon RX 9070 XT Steel Legend 16Go GDDR6",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:28.941Z"
    }
  ],
  "gpu-rtx-5070": [
    {
      "url": "https://www.ultrapc.ma/nvidia/9825-msi-geforce-rtx-5070-shadow-2x-oc-12go-gddr7.html",
      "price": 7599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 5070 SHADOW 2X OC 12Go GDDR7",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:31.499Z"
    },
    {
      "title": "MSI GeForce RTX 5070 VENTUS 3X OC 12Go GDDR7",
      "price": 7849,
      "stock": "OutOfStock",
      "url": "https://www.ultrapc.ma/nvidia/10209-msi-geforce-rtx-5070-ventus-3x-oc-12go-gddr7.html",
      "condition": "new",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:33.363Z"
    },
    {
      "title": "MSI GeForce RTX 5070 VENTUS 3X OC 12G",
      "price": 7849,
      "stock": "OutOfStock",
      "url": "https://pcgamercasa.ma/nvidia-rtx-50-series/4234-msi-geforce-rtx-5070-ventus-3x-oc-12g-pc-gamer-casa-maroc-4711377308281.html",
      "condition": "new",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:08.023Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/10335-inno3d-geforce-rtx-5070-12gb-twin-x2-gddr7.html",
      "price": 7999,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Inno3d GeForce RTX 5070 12Go GDDR7 Twin X2 GDDR7",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:36.248Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/asus-prime-geforce-rtx-5070-12gb-gddr7-oc-edition/",
      "price": 8000,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ASUS PRIME GeForce RTX 5070 12GB GDDR7 OC Edition",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:59.897Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/9826-kfa2-geforce-rtx-5070-1-click-oc.html",
      "price": 8299,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "KFA2 GeForce RTX 5070 1-Click OC 12Go GDDR7",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:37.957Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-graphiques/nvidia/zotac-gaming-nvidia-geforce-rtx-5070-solid-12go-gddr7/",
      "price": 8990,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ZOTAC GAMING NVIDIA GEFORCE RTX 5070 SOLID 12GO GDDR7",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:01.730Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/9888-gigabyte-geforce-rtx-5070-aero-oc-12go-gddr7.html",
      "price": 10299,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Gigabyte GeForce RTX 5070 AERO OC 12Go GDDR7",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:39.948Z"
    }
  ],
  "gpu-rtx-4090": [
    {
      "url": "https://www.ultrapc.ma/nvidia/7401-msi-geforce-rtx-4090-gaming-x-slim-24g.html",
      "price": 22299,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI GeForce RTX 4090 GAMING X SLIM 24Go GDDR6X",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:42.972Z"
    },
    {
      "title": "ASUS ROG Strix GeForce RTX 4090 OC Edition 24Go GDDR6X",
      "price": 30299,
      "stock": "OutOfStock",
      "url": "https://www.ultrapc.ma/nvidia/7023-asus-rog-strix-geforce-rtx-4090-oc-edition-24go-gddr6x.html",
      "condition": "new",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:44.641Z"
    },
    {
      "url": "https://www.ultrapc.ma/nvidia/7393-asus-rog-strix-geforce-rtx-4090-white-oc-edition-24go-gddr6x.html",
      "price": 30799,
      "stock": "OutOfStock",
      "condition": "new",
      "title": "ASUS ROG Strix GeForce RTX 4090 White OC Edition 24Go GDDR6X",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:46.555Z"
    }
  ],
  "mb-h610m-ddr4": [
    {
      "url": "https://www.ultrapc.ma/socket-1700/5698-msi-pro-h610m-e-ddr4.html",
      "price": 729,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI PRO H610M-E DDR4",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:48.388Z"
    },
    {
      "url": "https://rightech.ma/carte-mere-msi-pro-h610m-e-ddr4-solution-intel-fiable-et-economique-911-7d48-062.html",
      "price": 795,
      "condition": "new",
      "stock": "InStock",
      "title": "Carte Mère MSI PRO H610M-E DDR4 - Solution Intel Fiable et Économique (911-7D48-062)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:35:52.027Z"
    },
    {
      "url": "https://coindesprix.ma/msi-pro-h610m-e-ddr4-micro-atx-pcie-4-0/",
      "price": 859,
      "condition": "new",
      "stock": "InStock",
      "title": "MSI PRO H610M-E DDR4 Micro-ATX PCIe 4.0",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:36:00.863Z"
    }
  ],
  "mb-b760m-d4": [
    {
      "url": "https://www.ultrapc.ma/socket-1700/5869-asus-prime-b760m-k-d4.html",
      "price": 1099,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ASUS PRIME B760M-K D4",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:50.072Z"
    },
    {
      "url": "https://gamerplanet.ma/produit/carte-mere-asus-prime-b760m-k-d4/",
      "price": 1299,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "CARTE MERE ASUS PRIME B760M-K D4",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:52.691Z"
    }
  ],
  "mb-b760-atx-d5": [
    {
      "url": "https://www.iris.ma/26509-carte-mere-asus-tuf-gaming-b760-plus-wifi.html",
      "price": 2420,
      "condition": "new",
      "stock": "Unknown",
      "title": "ASUS TUF Gaming B760-Plus WIFI D5"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/cartes-meres/cartes-meres-socket-1700/asus-tuf-gaming-b760-plus-wifi-atx-ddr5-socket-intel-1700/",
      "price": 2449,
      "condition": "new",
      "stock": "Unknown",
      "title": "ASUS TUF Gaming B760-PLUS WIFI ATX DDR5 Socket Intel 1700",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:03.697Z"
    }
  ],
  "mb-b550m": [
    {
      "url": "https://www.iris.ma/17989-msi-mag-b550m-mortar-max-wifi-amd-b550-emplacement-am4-micro-atx-7c94-044r.html",
      "price": 2790,
      "condition": "new",
      "stock": "Unknown",
      "title": "MSI MAG B550M Mortar Max WiFi"
    }
  ],
  "mb-b650m": [
    {
      "url": "https://www.ultrapc.ma/socket-am5/7203-msi-pro-b650m-p.html",
      "price": 1549,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI PRO B650M-P",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:51.704Z"
    }
  ],
  "mb-b650-atx": [
    {
      "url": "https://www.ultrapc.ma/socket-am5/7387-asus-tuf-gaming-b650-plus-wifi.html",
      "price": 2649,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "ASUS TUF GAMING B650-PLUS WIFI",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:53.288Z"
    }
  ],
  "ram-16-ddr4": [
    {
      "url": "https://www.ultrapc.ma/memoire-vive-pc/3449-corsair-vengeance-lpx-series-low-profile-16go-2x-8go-ddr4-3200-mhz-cl16.html",
      "price": 599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair Vengeance LPX Series Low Profile 16Go (2x 8Go) DDR4 3200 MHz CL16",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:54.878Z"
    },
    {
      "url": "https://www.workstation.ma/produit/corsair-vengeance-lpx-16gb-8gb-x2-ddr4-3200mhz/",
      "price": 1220,
      "condition": "new",
      "stock": "Unknown",
      "title": "CORSAIR VENGEANCE LPX 16GB Kits DDR4 3200Mhz (8GB x2)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:52.507Z"
    },
    {
      "url": "https://www.ultrapc.ma/memoire-vive-pc/8388-corsair-vengeance-lpx-series-low-profile-16go-2x-8go-ddr4-3200-mhz-cl16.html",
      "price": 1349,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair Vengeance LPX Series Low Profile 16Go (2x 8Go) DDR4 3200 MHz CL16",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:56.948Z"
    },
    {
      "url": "https://africagaming.ma/corsair-vengeance-lpx/",
      "price": 1349,
      "condition": "new",
      "stock": "InStock",
      "title": "Corsair Vengeance LPX 16 Go DDR4 3200 MHz – Mémoire RAM",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:52.150Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/memoires-ram/ram-ddr4/corsair-vengeance-lpx-series-low-profile-16go-2x-8go-ddr4-3200-mhz-cl16/",
      "price": 1449,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair Vengeance LPX Series Low Profile 16Go (2x 8Go) DDR4 3200 MHz CL16",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:05.913Z"
    }
  ],
  "ram-32-ddr4": [
    {
      "url": "https://www.ultrapc.ma/memoire-vive-pc/7287-gskill-ripjaws-5-series-noir-32go-2-x-16go-ddr4-3600-mhz-cl18.html",
      "price": 799,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "G.Skill RipJaws 5 Series Noir 32Go (2 x 16Go) DDR4 3600 MHz CL18",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:58.567Z"
    }
  ],
  "ram-16-ddr5": [
    {
      "url": "https://www.ultrapc.ma/memoire-vive-ddr5/9923-kingston-fury-beast-16-go-ddr5-5600-mhz-cl40.html",
      "price": 2499,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Kingston FURY Beast 16 Go DDR5 5600 MHz CL40",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:00.480Z"
    }
  ],
  "ram-32-ddr5": [
    {
      "url": "https://inmedia.ma/product/g-skill-flare-x5-32-go-2x-16-go-ddr5-6000-mhz-cl30/",
      "price": 6500,
      "condition": "new",
      "stock": "Unknown",
      "title": "G.Skill Flare X5 32 Go (2x 16 Go) DDR5 6000 MHz CL30",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:40:53.227Z"
    },
    {
      "url": "https://rightech.ma/gskill-flare-x5-series-low-profile-32-go-2x-16-go-ddr5-6000-mhz-cl30-f5-6000j3038f16gx2-fx5.html",
      "price": 1660,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "G.Skill Flare X5 Series Low Profile 32 Go (2x 16 Go) DDR5 6000 MHz CL30",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:45:04.438Z"
    }
  ],
  "ram-64-ddr5": [
    {
      "url": "https://www.ultrapc.ma/memoire-vive-ddr5/5861-corsair-vengeance-ddr5-64go-2-x-32go-5600-mhz-cl40.html",
      "price": 2899,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair Vengeance DDR5 64Go (2 x 32Go) 5600 MHz CL40",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:02.220Z"
    }
  ],
  "ssd-nv2-500": [
    {
      "url": "https://www.ultrapc.ma/disques-ssd/5536-kingston-ssd-nv2-500gb-m2-nvme.html",
      "price": 419,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Kingston SSD NV2 500GB M.2 NVMe",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:03.868Z"
    }
  ],
  "ssd-p3plus-1tb": [
    {
      "url": "https://www.ultrapc.ma/disques-ssd/5580-crucial-p3-plus-m2-pcie-nvme-1tb.html",
      "price": 699,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Crucial P3 Plus M.2 PCIe NVMe 1TB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:05.386Z"
    }
  ],
  "ssd-990pro-1tb": [
    {
      "url": "https://www.ultrapc.ma/disques-ssd/5538-samsung-ssd-990-pro-m2-pcie-nvme-1tb.html",
      "price": 3199,
      "condition": "new",
      "stock": "InStock",
      "title": "Samsung SSD 990 PRO M.2 PCIe NVMe 1TB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:07.218Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/disques-durs-ssd/ssd/samsung-ssd-990-pro-m-2-pcie-nvme-1tb/",
      "price": 2399,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "SAMSUNG SSD 990 PRO M.2 PCIe NVMe 1TB 7450 Mo/s",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:08.128Z"
    }
  ],
  "ssd-sn850x-2tb": [
    {
      "url": "https://www.ultrapc.ma/disques-ssd/11067-western-digital-ssd-wd-black-sn850x-2-to.html",
      "price": 1699,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Western Digital SSD WD Black SN850X 2 To",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:09.042Z"
    }
  ],
  "ssd-870evo-1tb": [
    {
      "url": "https://micromad.ma/samsung-870-evo-1to-sata-prix/",
      "price": 1378.85,
      "condition": "new",
      "stock": "InStock",
      "title": "Samsung 870 EVO 1To SATA",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:45:08.156Z"
    },
    {
      "url": "https://tabtel.ma/4412-disque-dur-interne-1-tb-ssd-25-samsung-870-evo-mz-77e1t0beu.html",
      "price": 2990,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Disque dur interne 1 TB SSD 2.5″ Samsung 870 EVO (MZ-77E1T0B/EU)",
      "checkedOn": "2026-12-25"
    }
  ],
  "hdd-2tb": [
    {
      "url": "https://maxgaming.ma/shop/composants/disques-durs-ssd/hdd/seagate-barracuda-2-to-st2000dm008/",
      "price": 680,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Seagate BarraCuda 2 To (ST2000DM008)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:10.059Z"
    },
    {
      "url": "https://www.ultrapc.ma/disques-durs-et-ssd/628-seagate-barracuda-35-2tb.html",
      "price": 890,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Seagate BarraCuda 3.5\" 2TB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:10.659Z"
    }
  ],
  "psu-cv550": [
    {
      "url": "https://www.ultrapc.ma/alimentations-pc/3662-corsair-cv550-80plus-bronze-550w.html",
      "price": 690,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair CV550 80PLUS Bronze 550W",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:12.453Z"
    }
  ],
  "psu-mag650": [
    {
      "url": "https://www.ultrapc.ma/entre-600-w-et-699-w/4531-msi-mag-a650bn-80plus-bronze-650w.html",
      "price": 599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI MAG A650BN 80PLUS Bronze 650W",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:14.301Z"
    },
    {
      "url": "https://sltechspace.ma/product/msi-mag-a650bn-80plus-bronze-650w/",
      "price": 599,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI MAG A650BN 80PLUS Bronze 650W",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:55.072Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/alimentations/msi-mag-a650bn-80-plus-bronze-650w/",
      "price": 629,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI MAG A650BN 80 Plus Bronze 650W NON Modulaire",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:12.527Z"
    },
    {
      "url": "https://pcgamercasa.ma/psu-bronze/2628-msi-mag-a650bn-650w-atx-12v-80plus-bronze-Pc-Gamer-Casa-Maroc.html",
      "price": 649,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "MSI MAG A650BN - 80PLUS Bronze",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:11.212Z"
    },
    {
      "url": "https://www.inksolutions.ma/alimentation-pc/6128-bloc-alimentation-msi-mag-a650bn-650w-306-7zp2b11-ce0.html",
      "price": 670,
      "condition": "new",
      "stock": "InStock",
      "title": "Bloc alimentation MSI MAG A650BN 650W (306-7ZP2B11-CE0)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:55.226Z"
    },
    {
      "url": "https://networkservice.ma/catalogue/bloc-alimentation-msi-mag-a650bn-650w-306-7zp2b11-ce0",
      "price": 699,
      "condition": "new",
      "stock": "InStock",
      "title": "BLOC ALIMENTATION MSI MAG A650BN 650W (306-7ZP2B11-CE0)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:53.532Z"
    },
    {
      "url": "https://rk-work.ma/product/bloc-alimentation-msi-mag-a650bn-650w-306-7zp2b11-ce0/",
      "price": 699,
      "condition": "new",
      "stock": "InStock",
      "title": "Bloc alimentation MSI MAG A650BN 650W (306-7ZP2B11-CE0)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:57.602Z"
    }
  ],
  "psu-rme750": [
    {
      "url": "https://www.ultrapc.ma/entre-700-w-et-799-w/9831-corsair-rm750e-gold-noir-2025.html",
      "price": 1249,
      "condition": "new",
      "stock": "InStock",
      "title": "Corsair RM750e Gold Noir (2025)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:16.134Z"
    },
    {
      "url": "https://www.ultrapc.ma/alimentations-pc/5562-corsair-rm750e-80plus-gold.html",
      "price": 1299,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair RM750e 80PLUS Gold",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:17.867Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/alimentations/corsair-rm750e-80plus-gold-atx-3-0/",
      "price": 1450,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair RM750e 80PLUS Gold ATX 3.0 PCIE 5.0",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:14.651Z"
    }
  ],
  "psu-focus850": [
    {
      "url": "https://www.iris.ma/27109-alimentation-pc-seasonic-focus-gx-850-atx-3-2024.html",
      "price": 2550,
      "condition": "new",
      "stock": "Unknown",
      "title": "Seasonic Focus GX-850 850W Gold"
    }
  ],
  "psu-rm1000e": [
    {
      "url": "https://www.ultrapc.ma/plus-de-900-w/9833-corsair-rm1000e-gold-noir-2025.html",
      "price": 1899,
      "condition": "new",
      "stock": "InStock",
      "title": "Corsair RM1000e Gold Noir (2025)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:19.556Z"
    },
    {
      "url": "https://www.ultrapc.ma/alimentations-pc/5564-corsair-rm1000e-80plus-gold.html",
      "price": 2199,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair RM1000e 80PLUS Gold",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:21.832Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/alimentations/corsair-rm1000e-1000-watt-80-plus-gold/",
      "price": 2199,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair RM1000e 1000W 80 PLUS GOLD",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:16.494Z"
    }
  ],
  "case-air100": [
    {
      "url": "https://www.desertcart.ma/ar/products/445328727-air-100-argb-micro-atx-tower-with-four-argb-fans",
      "price": 3981.93,
      "condition": "new",
      "stock": "Unknown",
      "title": "Montech AIR 100 ARGB Micro-ATX Tower with Four ARGB Fans Pre Installed, Ultra-Minimal"
    }
  ],
  "case-4000d": [
    {
      "url": "https://pcgamercasa.ma/mid-tower/2646-corsair-4000d-airflow-tempered-glass-noir-Pc-Gamer-Casa-Maroc.html",
      "price": 949,
      "condition": "new",
      "stock": "InStock",
      "title": "Corsair 4000D AIRFLOW Tempered Glass (Noir)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:13.404Z"
    },
    {
      "url": "https://www.workstation.ma/produit/corsair-4000d-airflow-noir-maroc/",
      "price": 949,
      "condition": "new",
      "stock": "Unknown",
      "title": "Corsair 4000D AIRFLOW (Noir)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:35:59.273Z"
    },
    {
      "url": "https://www.ultrapc.ma/boitier-pc/4150-corsair-4000d-airflow-tempered-glass-noir.html",
      "price": 999,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair 4000D AIRFLOW Tempered Glass (Noir)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:24.133Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/boitiers/corsair-4000d-airflow-tempered-glass-noir/",
      "price": 1199,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Corsair 4000D AIRFLOW Tempered Glass (NOIR)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:18.177Z"
    },
    {
      "url": "https://myordi.ma/product/corsair-4000d-airflow-tempered-glass-boitier-pc/",
      "price": 1199,
      "condition": "new",
      "stock": "InStock",
      "title": "Corsair 4000D AIRFLOW Tempered Glass Boîtier PC | CC-9011200-WW",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:36:07.207Z"
    }
  ],
  "case-lancool216": [
    {
      "url": "https://www.ultrapc.ma/les-moyennes-tours/7248-lian-li-lancool-216-noir.html",
      "price": 1199,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Lian Li LANCOOL 216 Noir",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:26.117Z"
    },
    {
      "url": "https://maxgaming.ma/shop/composants/boitiers/lian-li-lancool-216-mesh-rgb-noir/",
      "price": 1349,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Lian Li LANCOOL 216 Mesh RGB (NOIR)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:19.817Z"
    }
  ],
  "case-north": [
    {
      "url": "https://www.ultrapc.ma/les-moyennes-tours/5568-fractal-design-north-charcoal-black.html",
      "price": 1799,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Fractal Design North Charcoal Black",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:27.915Z"
    }
  ],
  "cool-hyper212": [
    {
      "url": "https://www.ultrapc.ma/ventirads-processeur/11804-cooler-master-hyper-212-black.html",
      "price": 299,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Cooler Master Hyper 212 Black",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:30.165Z"
    }
  ],
  "cool-ak400": [
    {
      "url": "https://www.amkoy.ma/product/deepcool-ak400-black-38614",
      "price": 349,
      "condition": "new",
      "stock": "InStock",
      "title": "DeepCool AK400 Black",
      "checkedOn": "2026-12-28",
      "checkedAt": "2026-12-28T12:43:03Z"
    },
    {
      "url": "https://www.ultrapc.ma/ventirads-processeur/5969-deepcool-ak400-black.html",
      "price": 349,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "DeepCool AK400 Black",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:32.665Z"
    },
    {
      "url": "https://pcstore.ma/produit/deepcool-ak400-black-pcstorema/",
      "price": 349,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "DeepCool AK400 Black",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:36:00.434Z"
    }
  ],
  "cool-pa120": [
    {
      "url": "https://rightech.ma/thermalright-peerless-assassin-120-se-black-pa120se.html",
      "price": 600,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Thermalright Peerless Assassin 120 SE BLACK",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:07.220Z"
    }
  ],
  "cool-aio240": [
    {
      "url": "https://www.ultrapc.ma/kits-watercooling/7681-arctic-liquid-freezer-iii-240-black.html",
      "price": 899,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Arctic Liquid Freezer III 240 Black",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:34.590Z"
    }
  ],
  "cool-aio360": [
    {
      "url": "https://maxgaming.ma/shop/composants/refroidissement/watercooling/liquide-lian-li-galahad-ii-trinity-360-argb/",
      "price": 2200,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Lian Li Galahad II Trinity 360 ARGB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:42:21.543Z"
    },
    {
      "url": "https://www.ultrapc.ma/kits-watercooling/7682-lian-li-galahad-ii-lcd-360-black.html",
      "price": 3590,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Lian Li Galahad II LCD 360 (black)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:36.428Z"
    }
  ],
  "fans-p12-3": [
    {
      "url": "https://www.desertcart.ma/products/340068466-arctic-p12-pwm-pst-a-rgb-0db-3-pack-120",
      "price": 2351,
      "condition": "new",
      "stock": "Unknown",
      "title": "Arctic P12 PWM PST A-RGB (3-pack)"
    }
  ],
  "fans-uni-3": [
    {
      "url": "https://www.ultrapc.ma/ventilateurs-boitier/11570-lian-li-uni-fan-sl-infinity-wireless-120-black-triple-pack.html",
      "price": 1119,
      "condition": "new",
      "stock": "InStock",
      "title": "Lian Li UNI Fan SL-Infinity Wireless 120 Black (Triple Pack)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:38.446Z"
    }
  ],
  "mon-aoc-24": [
    {
      "url": "https://www.ultrapc.ma/moniteurs-gamer/6138-aoc-24g2sp-238-165hz.html",
      "price": 1899,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "AOC 24G2SP 23.8\" 165Hz",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:40.463Z"
    }
  ],
  "mon-m27q": [
    {
      "url": "https://sold.ma/produit/gigabyte-m27q-27-170hz-1440p-kvm-gaming/",
      "price": 2950,
      "condition": "new",
      "stock": "Unknown",
      "title": "GIGABYTE M27Q 27″ 170Hz 1440P -KVM Gaming",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:45:04.666Z"
    }
  ],
  "mon-g7-4k": [
    {
      "url": "https://www.inksolutions.ma/ecran-pc/2689-ecran-28-plat-gaming-smart-samsung-odyssey-g70b-4k-uhd-gamme-7-ls28bg700epxen.html",
      "price": 5990,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Écran 28\" Plat Gaming Smart Samsung Odyssey G70B 4K UHD gamme 7 (LS28BG700EPXEN)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:02.190Z"
    }
  ],
  "kb-k552": [
    {
      "url": "https://www.ultrapc.ma/claviers/8492-redragon-k552-tkl-rgb-outemu-red-switches.html",
      "price": 399,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Redragon K552 TKL RGB (Outemu Red Switches)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:42.470Z"
    }
  ],
  "kb-keychron-k8": [
    {
      "url": "https://www.desertcart.ma/products/645540611-keychron-k8-wireless-mechanical-keyboard-tenkeyless-layout-87-keys-bluetooth",
      "price": 5333,
      "condition": "new",
      "stock": "Unknown",
      "title": "Keychron K8 Wireless"
    }
  ],
  "mouse-g502": [
    {
      "url": "https://www.ultrapc.ma/souris/2262-logitech-g502-hero-rgb.html",
      "price": 449,
      "condition": "new",
      "stock": "InStock",
      "title": "Logitech G502 Hero RGB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:44.296Z"
    },
    {
      "url": "https://espacegamers.ma/product/logitech-g502-hero-rgb/",
      "price": 449,
      "condition": "new",
      "stock": "OutOfStock",
      "title": "Logitech G502 Hero RGB",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:41:07.404Z"
    }
  ],
  "mouse-viper": [
    {
      "url": "https://www.ultrapc.ma/souris/9292-razer-viper-v3-hyperspeed-noir.html",
      "price": 639,
      "condition": "new",
      "stock": "InStock",
      "title": "Razer Viper v3 HyperSpeed (Noir)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T00:43:46.027Z"
    }
  ],
  "net-tx50e": [
    {
      "url": "https://www.desertcart.ma/products/196892999-archer-tx50e-ax3000-wi-fi-6-bluetooth-5-2-pcie",
      "price": 1352,
      "condition": "new",
      "stock": "Unknown",
      "title": "TP-Link Archer TX50E WiFi 6"
    }
  ],
  "net-usb-wifi": [
    {
      "url": "https://www.tplinkshop.ma/produit/archer-tx20u-plus-adaptateur-usb-wi-fi-6-ax1800-bi-bande-antenne-gain-eleve/",
      "price": 790,
      "condition": "new",
      "stock": "InStock",
      "title": "Archer TX20U Plus – Adaptateur USB Wi-Fi 6 AX1800 bi-bande antenne gain élevé",
      "checkedOn": "2026-12-25"
    }
  ],
  "ssd-nv3-500": [
    {
      "url": "https://www.fournipro.ma/disque-dur-interne-ssd-kingston-nv3-m-2-2280-pcie-4-0-x4-nvme-500-go-snv3s-500gb.html",
      "price": 1280,
      "condition": "new",
      "stock": "Unknown",
      "title": "Disque Dur interne SSD Kingston NV3 M.2 2280 PCIe 4.0 x4 NVMe 500 Go  (SNV3S/500GB)",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:45.062Z"
    }
  ],
  "ssd-nv3-1tb": [
    {
      "url": "https://nextlevelpc.ma/ssd/93636-kingston-nv3-1tb-ssd-nvme-m2-2280.html",
      "price": 1949,
      "condition": "new",
      "stock": "InStock",
      "title": "Kingston NV3 1TB SSD NVMe M.2 2280 SSD M.2 2280 NVMe PCIe 4.0 4x - 1 To",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:27.228Z"
    },
    {
      "url": "https://buyit.ma/produit/kingston-ssd-nv3-1tb-m-2-nvme",
      "price": 1949,
      "condition": "new",
      "stock": "Unknown",
      "title": "Kingston SSD NV3 1TB M.2 NVMe",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:38.251Z"
    },
    {
      "url": "https://pcstore.ma/produit/kingston-nv3-pcie-4-0-nvme-1-to-pcstorema/",
      "price": 1999,
      "condition": "new",
      "stock": "InStock",
      "title": "Kingston NV3 1To M.2 Gen4 NVMe",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:32.440Z"
    },
    {
      "url": "https://irontech.ma/product/kingston-nv3-1to-ssd-nvme-pcie-4-0-m-2/",
      "price": 1999,
      "condition": "new",
      "stock": "InStock",
      "title": "Kingston NV3 1To SSD NVMe PCIe 4.0 M.2",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:39.354Z"
    },
    {
      "url": "https://ulpressbureau.ma/kingston-nv3-snv3s-1000g/",
      "price": 2390,
      "condition": "new",
      "stock": "InStock",
      "title": "Kingston NV3 SNV3S/1000G – SSD interne 1 To M.2 2280 NVMe PCIe 4.0 x4, 6000 Mo/s",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:29.403Z"
    }
  ],
  "ssd-nv3-2tb": [
    {
      "url": "https://elitegear.ma/product/kingston-nv3-2tb-ssd-nvme",
      "price": 3499,
      "condition": "new",
      "stock": "InStock",
      "title": "Kingston NV3 2TB SSD NVMe",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:49.521Z"
    },
    {
      "url": "https://mastergaming.ma/produit/kingston-ssd-nv3-2tb-m-2-nvme",
      "price": 3799,
      "condition": "new",
      "stock": "InStock",
      "title": "Kingston SSD NV3 2TB M.2 NVMe",
      "checkedOn": "2026-12-27",
      "checkedAt": "2026-12-27T01:34:49.064Z"
    }
  ]
};

// Keep the time of the source check, never the deployment or request time.
export const lastChecks = Object.values(market).flat().flatMap(o=>o.checkedAt
 ? [{url:o.url,price:o.price,stock:o.stock,liveAt:o.checkedAt}] : []);

// Historical prices remain useful estimates. Stock requires a fresh shop response.
for (const offers of Object.values(market)) {
 for (const offer of offers) if (!offer.liveAt) offer.stock = "Unknown";
}

export function listingPrices(id:string, offers=market[id]):PriceInfo {
 const prices=(condition:Offer["condition"])=>offers.filter(o=>o.condition===condition).map(o=>o.price);
 const range=(a:number[]):[number,number]|null=>a.length?[Math.min(...a),Math.max(...a)]:null;
 const fresh=prices("new"), used=prices("used");
 return {newPrice:fresh[0]??null,usedPrice:used[0]??null,newRange:range(fresh),usedRange:range(used),lastChecked:offers[0].checkedOn??checked,sourceId:new URL(offers[0].url).hostname,sampleSize:offers.length,currency:"MAD",confidence:"low",priceType:"listing",history:[]};
}

export function stockRank(id:string,condition:"new"|"used"){
 const offer=market[id]?.find(o=>o.condition===condition);
 return offer?.stock==="InStock"?0:offer?.stock==="Order"?1:offer?.stock==="Unknown"?2:3;
}

// Unknown stock is a lead to check with a seller, never a confirmed sellout.
export function soldOut(id:string, condition:Offer["condition"]) {
 const matching=market[id]?.filter(o=>o.condition===condition);
 return !!matching?.length && matching.every(o=>o.stock==="OutOfStock");
}
