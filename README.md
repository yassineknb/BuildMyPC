# BuildMyPC.ma

**Plan a PC in Moroccan dirhams, check which parts fit and ask a local shop for a quote.**

[Open BuildMyPC](https://build-my-pc-orcin.vercel.app/) · [Choose a budget](https://build-my-pc-orcin.vercel.app/smart-build) · [3D showroom](https://build-my-pc-orcin.vercel.app/showroom) · [Compare prices](https://build-my-pc-orcin.vercel.app/prices) · [Retailer inquiries](https://build-my-pc-orcin.vercel.app/partners)

[![CI](https://github.com/yassineknb/BuildMyPC/actions/workflows/ci.yml/badge.svg)](https://github.com/yassineknb/BuildMyPC/actions/workflows/ci.yml)

BuildMyPC is a free PC configurator for Morocco. The interface and buying guides are available in English, French and Arabic, including right-to-left layouts.

![Desktop builder with a rotatable PC and a Moroccan budget](docs/builder.webp)

## Try it

1. Choose **Help me choose**, enter your budget and pick what you want to do with the PC.
2. Compare suggestions, inspect the parts in 3D and review compatibility warnings.
3. Choose **Get a quote** to compare sellers. Check the number of matched parts before comparing subtotals.
4. Choose a recipient and optionally ask for assembly and testing. Review the draft in WhatsApp before sending it.

<img src="docs/shop.webp" alt="Shopping list and quote request on mobile" width="300" />

## What you can do

| Tool | What it covers |
| --- | --- |
| [Builder](https://build-my-pc-orcin.vercel.app/builder) | Part selection, compatibility, power estimates, 360° inspection and reference game benchmarks for selected GPUs |
| [Shopping list](https://build-my-pc-orcin.vercel.app/shop) | Compare shops by coverage, condition and stock, then request a quote |
| [Catalog](https://build-my-pc-orcin.vercel.app/catalog) | Product photos, seller links, history and browser-local price alerts |
| [Upgrade advice](https://build-my-pc-orcin.vercel.app/upgrade) | Plan changes to an existing PC |
| [Saved builds](https://build-my-pc-orcin.vercel.app/saved) | Reopen, compare, export and share builds without an account |

### Coverage and limitations

The catalog includes 69 components and 166 listings across 32 retailer domains. A listing can be a saved reference. Recently checked prices expire after 20 minutes, and stock can change before checkout. Alerts run while the site is open. History and builds stay in the current browser.

The viewer uses 26 local GLB files including alternate samples, plus geometry generated in code. Editions and dimensions can differ. Check the exact model with the seller before paying.

The site prepares quote requests. The seller confirms prices, delivery, payment and warranty. Listed shops are independent. No paid referral agreement is implied. [Buying terms and privacy](https://build-my-pc-orcin.vercel.app/privacy)

## Run locally

Use Node.js 24 and npm. The first run generates optimized 3D assets.

```bash
git clone https://github.com/yassineknb/BuildMyPC.git
cd BuildMyPC
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No account, database or API key is required. Set `NEXT_PUBLIC_APP_URL` for a different canonical origin.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Node test suite |
| `npm run lint` | Type-check with TypeScript |
| `npm run build` | Generate the production build |
| `npm start` | Serve the production build |
| `npm run models` | Rebuild changed preview assets |

## Project guide

- **Next.js App Router and TypeScript** in [src/app](src/app) and [src/components](src/components).
- **Pricing and compatibility** in [src/lib](src/lib). Read [price checks and imports](LIVE-UPDATE.md) before adding sellers.
- **Three.js** in [the scene renderer](src/components/builder/scene.ts). See [model coverage](docs/3D.md), [model licenses](public/models/credits.txt) and [image credits](IMAGE_CREDITS.md).
- **Retailer referrals** use campaign tags and limited server events. See [operations](docs/retailers.md).
- [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Release history](https://github.com/yassineknb/BuildMyPC/commits/main/)

## Retailers and assembly workshops

For catalog submissions or a referral pilot, [contact BuildMyPC](https://build-my-pc-orcin.vercel.app/partners) or email [Yassine](mailto:yassinekhanboub2@gmail.com).

## Rights

All rights reserved for the project code. Third-party assets retain their own terms. Check commercial permissions for product photography and other third-party assets before reuse.


## Moroccan marketplace pilot

See the [repository audit, pilot setup, pricing rules and release gates](docs/Morocco-platform.md). The core builder stays free. Production merchant access and real payments remain off.
