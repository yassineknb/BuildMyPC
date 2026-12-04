# BuildMyPC.ma — Audit report

_Date: 2026-12-04 · Scope: local-first Next.js application, catalogue, pricing, compatibility, persistence, exports, accessibility and docs._

## Executive summary

The application builds and works, but the original state had correctness, data-honesty and accessibility defects that could mislead users or block them: unbounded shared payloads, unsafe persistence hydration, local overrides omitted from exports, incomplete compatibility rules, ambiguous heuristic scores, mobile overflow, dialog focus leaks and secondary text below WCAG AA contrast.

All P0 and P1 findings were addressed and verified with TypeScript, the native test runner, a production compilation and browser QA. The catalogue remains explicitly a **demonstration dataset**: there are no sellers, listings, stock, verified prices, discounts, FPS or benchmarks.

## Verification baseline

| Check | Result |
| --- | --- |
| `npm run lint` (`tsc --noEmit`) | pass, exit 0 |
| `npm test` | **32/32 pass** |
| `npm audit --omit=dev` | **0 vulnerabilities** after removing unused `zod@4.1.11` |
| Production compile (Turbopack, compile-only) | pass; 24 route entries emitted |
| Route smoke test | final build on `:3106`, prior build on `:3100` | application routes 200; unknown top-level route 404 |
| Final browser token check | production build on `:3106` | dark `--subtle` `#8191a6`, light `#5f6f86`; computed ratios 4.73–6.05:1 |
| Mobile builder at 357 px | prior production build | no horizontal overflow; scrollWidth 347 px; final edit changes colours only |
| Browser console | no errors after fresh navigation |

## P0 — blockers

| ID | Finding | Root cause | Fix / acceptance |
| --- | --- | --- | --- |
| P0-01 | Shared build URLs could force expensive decoding and import arbitrary/unknown IDs. | The whole `?b=` payload was decoded and parsed without an encoded-length cap; category/product fields were not allow-listed or bounded. | `src/lib/build-io.ts`: 4096-character cap, bounded category list, known product/category/use-case allow-lists, 80-character name sanitisation, bounded budget, fail-closed `null`. Tests cover oversized, tampered, malformed and unknown-product payloads. |
| P0-02 | Corrupted or quota-blocked `localStorage` could leave pages on a loading skeleton or throw during hydration. | Direct storage use; the persist hydration error path did not force `hasHydrated`; saved arrays were unbounded. | `src/lib/store.ts` and `src/lib/workspace-state.ts`: safe storage adapter, version 2 migration, normalisation of builds/components/overrides/preferences, max 100 saved builds, max 4 comparisons, explicit hydration recovery and 600 ms UI fallback on saved/dashboard/builder/admin. Smart Build waits for hydration. Tests cover invalid products/categories, invalid compare IDs and unavailable storage. |
| P0-03 | Estimates could be read as real market facts, and used valuation could invent a value. | Demo values lacked consistent provenance; presets showed fabricated “savings”; the estimator substituted a new price or `0 MAD` when no used reference existed. | Demo labels are present on every price surface; preset purchase totals no longer show fabricated savings; `src/lib/estimator.ts` returns an honest unavailable range when no used reference exists; overrides are `pending`/low confidence. Tests cover no-new-price substitution and age/condition bounds. |
| P0-04 | Compatibility could accept an impossible CPU/board memory combination or a 16-pin GPU on an inadequate PSU. | CPU `memorySupport` was not checked; the 16-pin rule ignored qualified two-8-pin adapters; missing-part issues lacked a usable category parameter. | `src/lib/compatibility.ts`: CPU-memory mismatch error; 16-pin adapter error unless the PSU has native 12VHPWR or at least two 8-pin feeds; missing-component issues carry the category. `compatibility-panel.tsx` localises counts and limitations. Tests cover both. |
| P0-05 | JSON/CSV exports ignored local overrides and did not consistently carry the demo disclaimer. | Export helpers summed catalogue prices and accepted no override argument. | `src/lib/build-io.ts`: exports accept overrides, use `effectivePrice`, include `localAnnotations` and emit an explicit demo disclaimer. Regression test verifies override values and disclaimer. |

## P1 — high impact

| ID | Finding | Fix / acceptance |
| --- | --- | --- |
| P1-01 | Mobile builder overflowed (originally ~1735 px document width at a 357 px viewport). | `.grid > * { min-width: 0; }`; constrained builder grid columns; wrapping toolbar action group and demo badge. Builder and open summary measured 347 px scrollWidth at a 357 px viewport with no horizontal overflow. |
| P1-02 | Dialogs did not reliably trap focus, close on Escape or restore body scroll. | `src/lib/use-dialog-focus.ts`: focus trap, capture-phase Escape, initial `[data-autofocus]`, focus restoration and body scroll lock; applied to summary, mobile menu and command palette with `role="dialog"` and accessible names. QA confirmed focus stayed inside after 8 Tabs, Escape closes, scroll restored. |
| P1-03 | Small links/toggles missed the 24 px WCAG 2.2 target. | Product title/condition toggles, catalogue/prices links and footer links now use inline-flex with `min-h-6`; primary controls are 39–42 px high. |
| P1-04 | Secondary text (`--subtle`) failed 4.5:1 contrast in both themes. | Dark `#64748b` → `#8191a6` (5.52:1 on surface, 6.05:1 on background); light `#718096` → `#5f6f86` (5.12:1 on white, 4.73:1 on background). Still visually secondary to `--muted`. Final tokens were read back from the production build in a fresh browser session on `:3106`. |
| P1-05 | “Indice d'usage relatif” could be read as measured performance, and a cheaper weaker build could outrank a stronger one. | The value is actually value-per-dirham. The UI now labels **“Indice valeur / dirham”** with an explanation, and separately shows **“Score d'usage”** with “relative au catalogue, pas un benchmark”. FR/AR/EN updated. Verified on `:3100/smart-build`. |
| P1-06 | Price-history charts reused a fixed gradient ID and lacked an accessible name. | `useId()`, `role="img"`, `<title>` and theme variables. |
| P1-07 | Catalogue maximum-price filter used the cheapest condition instead of the price shown in the selected mode. | `src/components/catalog/explorer.tsx` now filters on `resolveAvailableCondition(preferredCondition(category, mode))` and its effective override price. |
| P1-08 | Admin override editor could show a bogus `0 MAD` reference and imply verification. | Explicit condition selection, `pending` status only, `?? null` fallback and `admin.override.noReference` in FR/AR/EN. |
| P1-09 | No explicit security headers or CSP. | `next.config.ts` adds CSP, `nosniff`, `DENY`, referrer and permissions policies, COOP, worker policy. Verified in response headers on `:3100`. |
| P1-10 | Unused production `zod@4.1.11` carried a high-severity advisory. | Declared but never imported. Removed from `package.json` and `package-lock.json`; no references remain; production audit is clean. |

## P2 — polish and resilience

| ID | Finding | Fix |
| --- | --- | --- |
| P2-01 | Raw translation placeholders such as `{category}` could appear. | Category parameter supplied; translation tests scan literal UI keys and parameters in FR/AR/EN. |
| P2-02 | Arabic RTL could overflow header/footer and micro-labels. | Explicit `dir=rtl`, RTL-aware icons and wrapping containers. QA switched the app to Arabic and confirmed no horizontal overflow. |
| P2-03 | Reduced-motion preference could be overridden by CSS animation. | `html[data-motion="reduced"]` and `prefers-reduced-motion` disable animation/transition durations; settings toggle persists and applies `data-motion`. |
| P2-04 | Toast and command-palette semantics. | Toasts use `role="status"`; command palette uses managed dialog focus and a labelled search. |
| P2-05 | Overrides could appear verified. | Overrides are normalised to `pending`, low confidence and no sample size. |
| P2-06 | Unknown dynamic catalogue/guide slugs return HTTP `200` with the in-app not-found UI. | The root loading boundary starts streaming before `notFound()`, so Next.js preserves the initial `200` and adds `noindex`. Unknown top-level routes still return `404`. Documented, not hidden; fixing would require a pre-render slug guard/proxy. |

## P3 — documentation and cleanup

| ID | Finding | Status |
| --- | --- | --- |
| P3-01 | README listed `zod` and described the tests as “dependency-free”. | Updated stack and commands; added `npm audit --omit=dev`. |
| P3-02 | Audit and final reports were missing while `PROGRESS.md` claimed they existed. | This report and `FINAL_REPORT.md` created; `PROGRESS.md` corrected. |
| P3-03 | Unused `scripts/dev-instrument.cjs` remains. | Not referenced by `package.json`, not part of the runtime. Deletion requires destructive approval and was deferred. |
| P3-04 | No git repository at workspace root. | Changes cannot be presented as a git diff. |

## Security review

- No authentication, database or external seller feed is required; the app remains local-first.
- No `eval`, `new Function`, unsafe redirect or user-controlled HTML sink. The only inline script is the constant theme/locale bootstrap in `src/app/layout.tsx`.
- Shared payloads are bounded and allow-listed; unknown products/categories are dropped rather than rendered.
- CSV/JSON export uses trusted catalogue data, bounded build fields and an explicit demo disclaimer.
- Admin is local-only and unauthenticated by design and must not be exposed as a production back office.
- Production dependency audit: 0 known vulnerabilities.

## Honest limitations

1. Every price is a **demo estimate**. No Moroccan merchant API, seller, listing, stock count, warranty offer, discount or verified price history is connected. This is intentional and labelled.
2. Performance and use indices are **relative heuristics**, not FPS, benchmarks or measured application scores.
3. Final-build browser QA was completed on a fresh server at `http://127.0.0.1:3106`; the earlier interactive QA (builder, dialogs, RTL, mobile) was completed at `:3100` on the immediately preceding production build. The `:3100` listener could not be replaced because process-kill approval was rejected, so that port still serves the older process. The final edits were colour tokens and an unused dependency removal; neither changes interaction behaviour.
4. Unknown catalogue/guide slugs render the in-app not-found UI with a streamed HTTP `200` plus `noindex`, not a hard `404`. This is Next.js streaming behaviour from the root loading boundary; unknown top-level routes correctly return `404`. Not changed in this audit.
5. The final `next build` typecheck phase cannot spawn under this sandbox (`spawn EPERM`); `tsc --noEmit` passes separately, and production compilation used `next build --experimental-build-mode compile`.
6. Unit/domain coverage is broad, but there is no browser E2E suite.

## Acceptance checklist

- [x] Malformed/oversized share links fail closed.
- [x] Corrupted local workspace normalises and hydrates safely.
- [x] Compatibility errors are explicit; uncertainty is not treated as compatible.
- [x] Missing used reference never becomes `0 MAD` or a new-price substitute.
- [x] Local overrides and demo disclaimer are present in exports.
- [x] Mobile builder has no horizontal overflow.
- [x] Dialogs trap focus, close on Escape and restore scroll.
- [x] Secondary text meets 4.5:1 by calculation.
- [x] Smart Build separates value-per-dirham from absolute use score.
- [x] Security headers and CSP are served.
- [x] Production dependencies report 0 vulnerabilities.
- [x] `npm run lint`, `npm test` and production compile pass.
- [x] Final build browser-verified on `:3106`; dark/light `--subtle` tokens read back and contrast computed at 4.73–6.05:1.
