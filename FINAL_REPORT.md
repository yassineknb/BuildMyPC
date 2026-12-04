# BuildMyPC.ma — Final report

_Date: 2026-12-04_

## Outcome

The platform is now a coherent, local-first Moroccan PC builder and price-intelligence demo with honest provenance labels, bounded data handling, working persistence/export/compare flows, compatibility uncertainty and responsive, keyboard-accessible UI.

The release does **not** claim live sellers, live listings, stock, verified prices, price history, FPS or benchmarks. All prices remain explicit demonstration estimates.

## Evidence

| Check | Command / method | Result |
| --- | --- | --- |
| TypeScript | `npm run lint` | pass, exit 0 |
| Test suite | `npm test` | **32/32 pass**, 0 fail |
| Production dependency audit | `npm audit --omit=dev` | **0 vulnerabilities** |
| Production compile | `next build --experimental-build-mode compile` (isolated `NEXT_DIST_DIR`) | pass; 24 route entries |
| Route smoke test | final production server on `:3106`; prior build on `:3100` | all app routes 200; unknown top-level route 404 |
| Final browser tokens | production server on `:3106` | dark `#8191a6`, light `#5f6f86`; computed contrast 4.73–6.05:1 |
| Mobile layout | 357 px viewport, prior production build | builder and open summary scrollWidth 347 px; no horizontal overflow; final edit changes colours only |
| Builder flow | select CPU | total 5.950 MAD; selected 1/13; correct next category and no raw placeholder |
| Persistence | save build | version 2 workspace, 1 saved build, CPU persisted |
| Share safety | malformed/oversized/tampered payloads | rejected or sanitised; tests pass |
| RTL | switch to Arabic | `lang="ar"`, `dir="rtl"`, no horizontal overflow |
| Dialogs | keyboard interaction | focus trap held after 8 Tabs; Escape closes; body overflow restored |
| Smart Build | generate with 22.000 MAD / gaming 1440p | deterministic result; value index and absolute use score both labelled |
| Console | fresh navigation | no console errors |

## Before / after

| Area | Before | After |
| --- | --- | --- |
| Tests | 19 checks | 32 pass, including share, overrides, estimator, smart-build and compatibility regressions |
| Production audit | high-severity advisory in unused `zod` | 0 vulnerabilities; unused dependency removed |
| Shared URL decode | unbounded before parsing | 4096-char cap + allow-listed and bounded fields |
| Local persistence | corrupted data could trap hydration | safe storage, version 2 migration, bounded normalisation, recovery timer |
| Exports | omitted local overrides and could omit disclaimer | overrides, local annotations and demo disclaimer included |
| Compatibility | incomplete CPU-memory and 16-pin checks | explicit errors/warnings, unknown not treated as compatible |
| Used valuation | could fall back to new price or `0 MAD` | honest unavailable range when no used reference exists |
| Smart Build score | “use index” was actually value-per-dirham | “Indice valeur / dirham” + separate absolute “Score d'usage” |
| Mobile builder | document width ~1735 px at 357 px viewport | no horizontal overflow; scrollWidth 347 px |
| Dialog focus | leaked outside overlay | trapped, Escape closes, focus and scroll restored |
| Secondary text | 3.7–4.1:1 contrast | 4.7–6.0:1 by WCAG calculation |
| Security headers | default Next headers only | CSP, nosniff, frame DENY, referrer, permissions, COOP, worker/manifest policies |

## Key implementation areas

- `src/lib/build-io.ts` — bounded share payloads, override-aware JSON/CSV exports and demo disclaimer.
- `src/lib/store.ts`, `src/lib/workspace-state.ts` — safe persistence, migration, normalisation and hydration recovery.
- `src/lib/compatibility.ts` + `src/components/compatibility-panel.tsx` — CPU memory, PSU connector/adapter, missing-part categories and honest uncertainty.
- `src/lib/pricing.ts`, `src/lib/performance.ts`, `src/lib/smart-build.ts` — effective prices, labelled heuristics, budget-safe generation.
- `src/lib/estimator.ts`, `src/lib/upgrade-advisor.ts` — honest used valuation and compatible upgrade plans.
- `src/components/builder/*`, `src/components/catalog/*`, `src/components/smart/*` — condition-aware selection, responsive layout, accessible controls.
- `src/lib/use-dialog-focus.ts` — shared focus trap, Escape handling, focus restoration and scroll lock.
- `src/app/design-system.css`, `src/app/globals.css` — AA secondary text, reduced-motion support and mobile grid constraints.
- `next.config.ts` — security headers and CSP.
- `tests/*.test.ts` — 32 domain and UI-contract checks.

## Exact verification commands

```powershell
npm run lint
npm test
npm audit --omit=dev

$env:NODE_ENV='production'
$env:NEXT_DIST_DIR='.next-verify'
$env:NEXT_TELEMETRY_DISABLED='1'
node node_modules\next\dist\bin\next build --experimental-build-mode compile
```

Production QA server used:

```powershell
$env:NODE_ENV='production'
$env:NEXT_DIST_DIR='.next-final'
$env:NEXT_TELEMETRY_DISABLED='1'
node node_modules\next\dist\bin\next start -p 3100
```

Final-build browser QA used the same production artefacts on a fresh server:

```powershell
$env:NODE_ENV='production'
$env:NEXT_DIST_DIR='.next-verify2'
$env:NEXT_TELEMETRY_DISABLED='1'
node node_modules\next\dist\bin\next start -p 3106
```

Port 3000 was not touched.

## Honest limitations

1. **Demo-only prices.** No seller, listing, stock, warranty, discount, source URL or verified history exists. The UI must keep saying so.
2. **Heuristic indices.** Use scores and value-per-dirham are BuildMyPC-relative, not benchmarks or FPS.
3. **Final-build browser QA used port `:3106`.** A fresh production server on `:3106` verified all routes, 404 handling, console state and the actual computed `--subtle` colours in both themes. The earlier interactive suite (builder, dialogs, RTL, 357 px mobile) ran on `:3100` against the immediately preceding production build. The `:3100` listener could not be replaced because process-kill approval was rejected; that port still serves the older process. The final edits changed colour tokens and removed an unused dependency, so interaction behaviour is unchanged.
4. **Unknown dynamic slugs are soft 404s.** `/guides/<unknown>` and `/catalog/<unknown>` render the in-app not-found UI with HTTP `200` and a `noindex` tag, because the root loading boundary starts streaming before `notFound()`. Unknown top-level routes correctly return `404`. This matches documented Next.js streaming behaviour and is not hidden.
5. **Environment build caveat.** The full `next build` typecheck phase cannot spawn under this sandbox (`spawn EPERM`); TypeScript is run separately and passes. Production compilation uses compile-only mode.
6. **No E2E framework.** Test coverage is unit/domain plus manual browser QA.
7. **Local-only admin.** Unauthenticated and local by design; never expose it as a real back office.
8. **Unused diagnostic script.** `scripts/dev-instrument.cjs` remains unreferenced; deletion requires destructive approval.
9. **No git history.** Workspace changes cannot be shown as a git diff.

## Readiness

Suitable as a premium local-first demonstration and portfolio-grade configurator. Not suitable for live commerce until real merchant feeds, stock, warranty and provenance checks are integrated and clearly sourced.
