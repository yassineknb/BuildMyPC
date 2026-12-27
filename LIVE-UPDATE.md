# BuildMyPC · Live price and model update

Use Node 24. Run `npm ci` and `npm run dev` for local development. For production run `npm run build` then `npm start`.

## Prices

Visit /prices to compare new and used offers and filter by stock. The catalog includes 166 listings covering 69 products. Listings are references until a recent price check succeeds. Availability varies and some stores decline automated checks.

The first visit starts a scan of fixed URLs. Vercel processes work in bounded batches after the response. Later requests can resume an unfinished scan and start another 15 minutes after completion. Instances have independent caches. The browser merges recent quotes and expires them after 20 minutes. Alerts run while the site is open. No inventory is reserved.

For permissioned captures, run `npm run prices:import -- <folder>`. Read the manifest format in scripts/import-prices.mjs first. Each listing retains its actual collection time.

## 3D

Open /showroom and choose a model under Try other parts in 3D. Change View for a close-up. There are 26 local GLB files including alternate samples. Card models represent specific vendor editions. A shop may sell a different edition. Preview dimensions and fit checks must be confirmed against the actual part. No exact matching motherboard files were verified. See public/models/credits.txt for attribution. The LPX memory preview is now generated in code.

### Five additions
- [ASUS ROG Strix GeForce RTX 4090 OC Edition](https://sketchfab.com/models/689ed7f461a44066a7e08c151000740a) by Muha (CC BY 4.0)
- [MSI GeForce RTX 5070 VENTUS 3X OC](https://sketchfab.com/models/732fd2bb31404894a220904526d13c03) by Darky Vip 3D (CC BY 4.0)
- [Sapphire NITRO+ RX 9070 XT (Full Internals)](https://sketchfab.com/models/6bc391649f5849e5b297bd341ac93b33) by realw1zzey (CC BY 4.0)
- [AMD Ryzen 7 5700X3D](https://sketchfab.com/models/f65c7a88018c4e9ab9de319558f75e32) by shig0 (CC BY 4.0)
- [Intel Core i7 14700K 3D model](https://sketchfab.com/models/bdb2c7ecb9c747248a6d961795bf0d2e) by lime.ball.animations (CC BY 4.0)

## Guides
All six articles, their lists and related links use English, French or Arabic. The language control is in the top bar or the menu on smaller screens. Seller titles remain in their source language. Previous reports describe older snapshots.
