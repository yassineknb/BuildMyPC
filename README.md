# BuildMyPC.ma

**BuildMyPC.ma** is a premium, local-first Moroccan PC building and hardware price-intelligence web app. It helps users compose a coherent desktop, estimate realistic costs in Moroccan dirham (MAD), compare new versus used parts, value an existing PC and plan an upgrade — without accounts, fake sellers, invented stock or paid AI calls.

> **Data honesty first.** Every price in the shipped catalog is a **demo estimate** (`priceType: "demo-estimate"`, source `demo-reference`, confidence low by default). No merchant feed, seller listing, stock count, discount or verified price history is connected or displayed. The UI labels this everywhere. See [docs/methodology.md](docs/methodology.md).

## Feature set

- **Custom builder** — 13 linked categories, compatibility checks, power estimate, live MAD totals, new/used/hybrid modes, local persistence, plain-text and CSV export.
- **Smart Build** — deterministic, budget-based generation of up to three configurations (performance, value, reliability/upgrade), with an explicit insufficient-budget state. No AI API and no randomness.
- **Catalog and product pages** — category, search, socket, brand, condition, budget and sort filters; static detail pages with specs, demo price bands, an inline demo price chart and related products.
- **Component and build comparison** — up to four components or four saved builds, side by side, with price, performance and compatibility deltas.
- **Used hardware intelligence** — demo used ranges, estimated savings, inspection checklist and a strict no-listing policy.
- **PC estimator** — indicative resale range from age and condition, with the formula exposed; printable.
- **Upgrade advisor** — bottleneck-aware suggestions within a budget, checked for compatibility, applicable directly to the builder.
- **Price history** — demo series explorer with explicit “not verified history” labelling.
- **Saved, shared and dashboard** — localStorage builds, base64url share links, JSON/CSV export, local stats. No sync.
- **Guides** — French editorial guides; no invented FPS or seller claims.
- **Settings and local admin** — theme, language (FR/AR/EN with RTL), city, demo badges, reduced motion, price overrides, source status and catalog health.
- **Accessibility and design** — WCAG 2.2 AA-oriented contrast/focus, skip link, reduced motion, responsive mobile builder with sticky total bar, light and dark themes.

## Stack

Next.js 16 App Router · React 19 · TypeScript strict · Tailwind CSS 4 · Zustand 5 (persisted) · Recharts · Lucide. PostgreSQL + Prisma are specified as the server-side architecture but are **not connected** in this local-first release.

## Getting started

Requirements: Node.js 22+ (tested with Node 26), npm 10+.

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint      # tsc --noEmit
npm test          # native Node test runner + TypeScript loader
npm run build     # production build
npm audit --omit=dev  # production dependency audit
```

If npm runs in a restricted environment, point the cache into the workspace: `npm_config_cache=.npm-cache npm install`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home, trust framing, budget launcher, presets |
| `/builder` | Full custom builder |
| `/smart-build` | Deterministic budget generator |
| `/catalog`, `/catalog/[slug]` | Catalog and product detail |
| `/compare` | Component comparison |
| `/builds/compare` | Complete build comparison |
| `/saved`, `/builds/shared` | Saved builds and shared build links |
| `/used` | Used hardware intelligence |
| `/estimator` | Existing-PC valuation |
| `/upgrade` | Upgrade advisor |
| `/prices` | Demo price history explorer |
| `/guides`, `/guides/[slug]` | Buying guides |
| `/dashboard` | Local workspace overview |
| `/settings` | Preferences and local data |
| `/admin` | Local demo administration |
| `/methodology` | Pricing and trust methodology |

## Project structure

```text
src/app/            App Router pages, layout, global error/loading/404
src/components/     Feature UI (builder, catalog, compare, …) and primitives
src/lib/            Pure domain logic: catalog, compatibility, pricing,
                    performance, smart-build, estimator, upgrade-advisor,
                    build-io, Zustand store, i18n, messages
src/lib/data/       Demo catalog dataset and declared sources
src/lib/guides/     French guide content
tests/              Node test runner suites + native TypeScript loader
prisma/schema.prisma Server-side data model (not connected at runtime)
docs/               Architecture, methodology, deployment, onboarding
```

## Honesty rules

- Never present demo ranges as verified market prices.
- Never invent sellers, availability, discounts, FPS, benchmarks or price history.
- Performance and compatibility scores are relative, deterministic demonstration heuristics.
- Export and share payloads carry the demo disclaimer.
- No CAPTCHA, authentication, robots or terms bypassing, and no scraping.
- The admin console is local-only, unauthenticated and must not be exposed as a real back office.

## License

Private project. All product names and brands remain the property of their respective owners.