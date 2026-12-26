# BuildMyPC · Live price and model update

Run npm ci and npm run build. Start the local app with node --use-system-ca node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3000 using Node 26. Open http://127.0.0.1:3000. Run npm test to check the automated tests.

## Prices

Visit /prices to compare new and used offers and filter by stock. The app checks 140 configured seller pages covering 66 products. Ten pages list used parts across five products. These listings cannot provide an entire second-hand PC. No seller account or API key is required. Check the exact variant, warranty, delivery cost and availability on the seller page before purchase.

The Node server polls only fixed URLs from src/lib/market.ts. The first visitor starts the scan. Each server process shares an in-memory cache and starts a new check when requested at least 15 minutes after the last scan finishes. Keep the Node process running. A short-lived serverless deployment would need a scheduled worker and shared storage.

The included export records 127 refreshed offers, including 8 used. The remaining 13 keep their previous price with unknown stock. A refresh checks product headings, price metadata, currency where provided and structured availability. Redirects and unusual changes require manual review. Prices are snapshots and the site does not reserve inventory.

## 3D

Open /showroom and choose a model under Try other parts in 3D. Change View for a close-up. There are 27 local GLB files including alternate samples. Card models represent specific vendor editions. A shop may sell a different edition. Preview dimensions and fit checks must be confirmed against the actual part. No exact matching motherboard files were verified. See public/models/credits.txt for creator licenses including the noncommercial Corsair LPX asset. Obtain commercial permission or replace that asset before monetizing.

### Five additions
- [ASUS ROG Strix GeForce RTX 4090 OC Edition](https://sketchfab.com/models/689ed7f461a44066a7e08c151000740a) by Muha (CC BY 4.0)
- [MSI GeForce RTX 5070 VENTUS 3X OC](https://sketchfab.com/models/732fd2bb31404894a220904526d13c03) by Darky Vip 3D (CC BY 4.0)
- [Sapphire NITRO+ RX 9070 XT (Full Internals)](https://sketchfab.com/models/6bc391649f5849e5b297bd341ac93b33) by realw1zzey (CC BY 4.0)
- [AMD Ryzen 7 5700X3D](https://sketchfab.com/models/f65c7a88018c4e9ab9de319558f75e32) by shig0 (CC BY 4.0)
- [Intel Core i7 14700K 3D model](https://sketchfab.com/models/bdb2c7ecb9c747248a6d961795bf0d2e) by lime.ball.animations (CC BY 4.0)

## Guides
All six articles, their lists and related links use English, French or Arabic. The language control is in the top bar or the menu on smaller screens. Seller titles remain in their source language. Previous reports describe older snapshots.
