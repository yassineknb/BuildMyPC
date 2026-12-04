# Architecture

## Overview

BuildMyPC.ma is a single Next.js App Router application. All decision logic runs client-side against a seeded, versioned demo catalog. There is no runtime database, authentication layer or third-party API in this release. The server component tree is used for routing, static generation and metadata; interactive workspaces are client components.

```text
User interaction
  → Zustand persisted store (localStorage)
  → pure domain modules (compatibility, pricing, performance, smart-build, estimator, upgrade)
  → presentational components (builder, compare, catalog, saved, dashboard)
  → optional share/export (base64url URL, JSON, CSV)
```

## Runtime boundaries

| Layer | Location | Responsibility |
| --- | --- | --- |
| Routing and metadata | `src/app/**/page.tsx` | Static routes, `generateStaticParams`, `generateMetadata`, `notFound` |
| Interactive workspaces | `src/components/**` | Local state, derived calculations, accessible controls |
| Domain logic | `src/lib/*.ts` | Pure, deterministic, testable functions |
| Dataset | `src/lib/data/*` | Demo products and declared sources |
| Persistence | `src/lib/store.ts` | Zustand `persist` middleware; versioned localStorage |
| Localization | `src/lib/i18n.tsx`, `src/lib/messages/*` | FR/AR/EN dictionaries, RTL direction, MAD formatting |
| Theme | `src/lib/theme.tsx` | Dark, light or system theme, no flash on load |

## Domain modules

- **catalog.ts** — exported `PRODUCTS`, lookup by slug/id, per-category lookups. The demo dataset is the only source in this release.
- **compatibility.ts** — `analyzeCompatibility(parts)` returns a status, score and structured issues. Blocking checks: CPU/board socket, RAM type/capacity/modules, case form factor, GPU clearance, cooler height, PSU connectors/wattage. Non-blocking warnings cover single-channel RAM, high-speed DDR5 validation, BIOS notes and tight clearances.
- **pricing.ts** — `effectivePrice`, `computePricing`, `totalPriceRange`. A local override wins for the relevant condition. Missing prices are represented as `null`, never as zero. Confidence is derived from available prices, source status and overrides.
- **performance.ts** — relative deterministic scores. `buildPerformance` and `performanceForUseCase` take resolved `Parts`, not precomputed scores. No FPS is produced.
- **smart-build.ts** — deterministic candidate selection under a budget. Exposes `SmartBuildInput`, at most three configurations, and an explicit insufficient-budget result with a minimum viable budget.
- **estimator.ts** — resale estimate = used reference × age factor × condition factor, bounded to an indicative low/high range. The constants are exported and documented in the UI.
- **upgrade-advisor.ts** — priority categories per use case, candidates filtered by remaining budget and compatibility, with a minimum score delta. Returns a plan that can be applied to the builder.
- **build-io.ts** — base64url payload encode/decode, JSON and CSV export, and a disclaimer-bearing payload. Unknown products are dropped on decode; malformed payloads fail closed.
- **specs.ts / build-view.ts** — human-readable key specs and a normalized parts list used by tables, summaries and exports.

## State

`src/lib/store.ts` is a persisted Zustand store:

```text
current            the build being edited
savedBuilds        local builds
compareBuildIds    up to four build ids
priceOverrides     local price overrides keyed by product id
preferences        language adjacency: city, mode, demo badges, reduced motion
hasHydrated        client hydration guard
```

All mutations are synchronous. Nothing is sent over the network. Clearing local data calls `persist.clearStorage()`.

## Rendering and SEO

- Product, guide and shared pages resolve params server-side and `notFound()` for unknown identifiers.
- `generateStaticParams` pre-renders product and guide slugs.
- Shared build pages are `noindex`; admin is `noindex, nofollow`.
- Metadata is per page; the layout owns the skip link, header/footer and global providers.

## Security headers

`next.config.ts` sets `poweredByHeader: false` and security headers (nosniff, DENY framing, strict-origin referrer policy, restrictive permissions policy, same-origin opener policy). No secrets are read. No user input is executed as HTML.

## Future server architecture

PostgreSQL + Prisma are modeled in `prisma/schema.prisma`: users, products, price observations, sources, builds and moderation. Enabling them requires a separate authenticated deployment, migrations, role-based access, rate limiting, audit logging and a written-source onboarding process. The local-first UI must keep working when the database is absent.

## Testing

`npm test` uses the Node test runner with native TypeScript stripping and a tiny resolver for `@/` aliases (`tests/loader.mjs`, `tests/resolver.mjs`). Suites cover compatibility, pricing, build encoding/exports, deterministic smart build, estimator math, upgrade planning and translation coverage. Production build may require spawning child processes; in restricted sandboxes use `npm run lint` plus the test suite and verify the build in a normal shell.