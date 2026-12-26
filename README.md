# BuildMyPC · Morocco

For installation, price updates and 3D model coverage, see [Setup and coverage](LIVE-UPDATE.md).

## First visit

- Use the sun or moon button in the header to change the theme. Settings also lets you follow your device's light or dark preference.
- For a first PC, use the guided builder and enter your budget in dirhams. Any whole number from 2,000 to 100,000 works.
- In the catalog, select New or Used to see offers in that condition. With All selected, your preferred condition takes priority if it meets the price and stock filters. Check the offer date and availability before you buy.

## Development

The main color palettes live in src/app/themes.css. Run npm test after changing the theme or catalog logic. The tests include text contrast checks and combinations of budget, stock and condition filters.

See [Guided builder](GUIDED-BUILDER.md) for earlier design notes.

## Archived release notes

The following snapshots describe earlier releases. See the setup link above for current prices and model coverage.

## December 24, 2026 update

The price data in src/lib/market.ts supersedes the old demo prices described below. The 131 listings include sold-out reference prices and import offers. Check actual stock, shipping, warranty and exact SKU before purchase. This snapshot does not refresh automatically. Used offers exist for four GPUs. No fully used system can be priced from these listings. Hybrid builds use new parts where used prices are missing.

The product gallery uses representative photos. Variants, packaging and board partners can differ. The assembled photo is illustrative and the rotatable layout approximates placement. See IMAGE_CREDITS.md for sources and review rights before publishing.

## Original project notes (historical)

<div align="center">

<img src="src/app/icon.svg" alt="BuildMyPC.ma" width="78" height="78" />

# BuildMyPC.ma

**Build a coherent PC. Know what it should cost in Morocco.**

A local-first PC builder and hardware price-intelligence workspace for the Moroccan market — explicit compatibility, MAD budgets, new/used/hybrid planning and honest demo pricing.

[![CI](https://github.com/yassineknb/BuildMyPC/actions/workflows/ci.yml/badge.svg)](https://github.com/yassineknb/BuildMyPC/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-5FA04E?logo=nodedotjs&logoColor=white)
![Prices](https://img.shields.io/badge/prices-demo_estimates-E8A33D)

</div>

---

> **Data honesty first.** Every price in the shipped catalog is a labelled **demo estimate** (`priceType: "demo-estimate"`, source `demo-reference`, low confidence). No merchant feed, seller listing, stock count, discount or verified price history is connected. The interface says so wherever a price appears. See [docs/methodology.md](docs/methodology.md).

## Why this exists

Moroccan PC builders juggle marketplace listings, imported parts, used hardware and inconsistent advice. BuildMyPC.ma replaces that with one deterministic workspace: pick parts that actually fit, see a realistic MAD total, understand which numbers are estimates, and keep the whole build on your own device.

It is deliberately **not** an AI chatbot and **not** a marketplace. There is no scraping, no invented seller, no fake discount and no paid inference call.

## Features

| Area | What it does |
| --- | --- |
| **Builder** | 13 linked categories, compatibility checks, power estimate, live MAD totals, new/used/hybrid modes, local persistence and text/CSV export. |
| **Smart Build** | Deterministic budget-based generation of up to three configurations (performance, value, reliability/upgrade), with an explicit insufficient-budget state. |
| **Catalog** | Search plus category, socket, brand, condition, budget and sort filters; static detail pages with specs, demo price bands and related parts. |
| **Comparison** | Up to four components or four saved builds side by side, with price, performance and compatibility deltas. |
| **Used hardware** | Demo used ranges, estimated savings, an inspection checklist and a strict no-listing policy. |
| **Estimator** | Indicative resale range from age and condition, with the formula exposed and a printable result. |
| **Upgrade advisor** | Bottleneck-aware suggestions inside a budget, compatibility-checked and applicable directly to the builder. |
| **Price history** | Demo-series explorer with explicit “not verified history” labelling. |
| **Workspace** | Saved builds in `localStorage`, base64url share links, JSON/CSV export and local statistics. No account, no sync. |
| **Guides** | Editorial buying guides (French content) without invented FPS or seller claims. |
| **Settings** | Theme, French/Arabic/English UI with RTL, city, demo badges, reduced motion, local price overrides and catalog health. |
| **Accessibility** | WCAG 2.2 AA-oriented contrast and focus, skip link, reduced-motion support, responsive builder with a sticky total bar, light and dark themes. |

## Stack

- **Framework:** Next.js 16.5 App Router, React 19.3, TypeScript 5.9 (strict)
- **Styling:** Tailwind CSS 4.3, custom design tokens, Geist font
- **State:** Zustand 5 with persisted local workspace (`buildmypc.workspace.v1`, schema v2)
- **UI:** Recharts, Lucide, accessible primitives
- **Tests:** native Node test runner with a TypeScript loader
- **Planned, not connected:** PostgreSQL + Prisma (`prisma/schema.prisma` only)

## Quick start

Requirements: **Node.js 22+** (tested on Node 26) and npm 10+.

```bash
git clone https://github.com/yassineknb/BuildMyPC.git
cd BuildMyPC
npm ci
npm run dev        # http://localhost:3000
```

No environment variable is required for local development. Copy `.env.example` only if you want to change the public origin.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (includes TypeScript) |
| `npm start` | Serve the production build |
| `npm run lint` | `tsc --noEmit` |
| `npm test` | 32 unit tests via the Node test runner |
| `npm audit --omit=dev` | Production dependency audit |

If npm runs in a restricted environment, keep its cache inside the project: `npm_config_cache=.npm-cache npm ci`.

## Architecture

```text
src/app/            App Router pages, metadata, sitemap, robots, proxy gate
src/components/     Feature UI (builder, catalog, compare, admin, …) and primitives
src/lib/            Pure domain logic: compatibility, pricing, performance,
                    smart-build, estimator, upgrade-advisor, build-io,
                    Zustand store, i18n and message catalogs
src/lib/data/       Demo catalog and declared sources
src/lib/guides/     Guide content
src/proxy.ts        Production 404 gate for /admin and /api/admin
tests/              Node test suites and TypeScript loader
prisma/             Server data model, not used at runtime
docs/               Architecture, methodology, deployment and onboarding
```

**Data flow:** static catalog → pure selectors and compatibility rules → Zustand workspace persisted in `localStorage` → pages and exports. There is no backend call in the current release, so the app works offline after the first load and never uploads a build.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Home, trust framing, budget launcher and presets |
| `/builder` | Full custom builder |
| `/smart-build` | Deterministic budget generator |
| `/catalog`, `/catalog/[slug]` | Catalog and product detail |
| `/compare`, `/builds/compare` | Component and complete-build comparison |
| `/saved`, `/builds/shared` | Saved builds and share links |
| `/used`, `/estimator`, `/upgrade` | Used intelligence, valuation and upgrade advice |
| `/prices` | Demo price-history explorer |
| `/guides`, `/guides/[slug]` | Buying guides |
| `/dashboard`, `/settings` | Local workspace and preferences |
| `/methodology` | Pricing and trust methodology |

## Testing

```bash
npm run lint
npm test
npm run build
```

The suite covers translation-key parity, smart-build determinism, compatibility and hybrid rules, insufficient-budget handling, upgrade planning, estimator bounds, workspace normalization, price-override limits and storage fallbacks. CI runs all three commands on every push and pull request.

## Deployment

The app is a standard Next.js App Router project and deploys to **Vercel** without a custom server or database.

1. Import `yassineknb/BuildMyPC` in Vercel; the framework preset is detected automatically.
2. Use Node.js **22+**, install `npm ci`, build `npm run build`.
3. Set `NEXT_PUBLIC_APP_URL` to the canonical public origin, for example `https://buildmypc.ma`. It drives canonical metadata, `sitemap.xml` and `robots.txt`.
4. Deploy. No database, secret or third-party API key is required.

Any Node host works with `npm ci && npm run build && npm start` (honour `PORT`).

**Admin safety:** `/admin` and `/api/admin/*` return **404 in every production build**, including Vercel previews, because the console has no authentication. It stays available under `npm run dev` only. There are no administrative API routes in this release.

## Known limitations

- **Demo prices only.** Ranges are curated estimates, not live merchant quotes. Stock, sellers, discounts and verified history are not modelled.
- **Local-first.** Builds live in one browser profile; there is no account, cloud sync or server-side share storage. Clearing site data removes them.
- **No production admin.** The console is a local demonstration surface and is intentionally unreachable once deployed.
- **Prisma is not wired.** The schema documents a future server model; no client, migration or query exists.
- **Heuristics, not benchmarks.** Compatibility and performance scores are deterministic relative signals, not measured FPS.
- **Editorial language.** Guide bodies are French; the application UI supports French, Arabic and English.

## Roadmap

- Verified Moroccan merchant feeds with per-price provenance and timestamps
- PostgreSQL/Prisma sync, accounts and durable server-side share links
- Price alerts and basket-level budget tracking
- More buying guides and additional locales
- Automated accessibility and visual regression checks

## Contributing & security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Never open a public issue containing a secret or an exploitable detail.

## License

No open-source license is granted. All rights reserved. Product names and brands remain the property of their respective owners.
