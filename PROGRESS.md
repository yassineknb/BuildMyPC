# BuildMyPC.ma — Progress

_Last updated: 2026-12-04_

## Status

| Phase | State | Notes |
| --- | --- | --- |
| 1. Baseline and audit | Complete | Findings recorded in `AUDIT_REPORT.md`; final evidence in `FINAL_REPORT.md`. |
| 2. Core correctness fixes | Complete | Share bounds, persistence, compatibility, pricing/conditions, estimator, Smart Build and exports. |
| 3. UI/UX, accessibility and i18n | Complete | Mobile overflow, dialog focus, target sizes, contrast, RTL, reduced motion, honest score labels. |
| 4. Regression and production verification | Complete | 32/32 tests, `tsc`, production compile and browser QA pass. The final build was verified on `:3106`; interactive QA ran on `:3100` against the preceding build. |
| 5. Documentation | Complete | Audit, final report, README and progress updated. |

## Evidence

- `npm run lint` (`tsc --noEmit`): pass.
- `npm test`: **32/32 pass**.
- `npm audit --omit=dev`: **0 vulnerabilities**.
- Production compile: pass, 24 route entries.
- Browser QA on `:3100`: builder selection/save, mobile no horizontal overflow, Arabic RTL, dialog focus/Escape/scroll and console verified.
- Final build browser QA on `:3106`: all routes 200, unknown top-level route 404, actual dark `--subtle` `#8191a6` and light `#5f6f86`; computed contrast 4.73–6.05:1.
- Port 3000 left untouched.

## Honesty guardrails

- No seller, listing, stock, warranty, discount, URL, FPS or benchmark is invented.
- All prices are labelled demo estimates; price history is demo data.
- Performance/use/value indices are relative heuristics, not measured performance.
- Unknown compatibility input is not silently treated as compatible.
- Missing used prices return unavailable, never `0 MAD` or a new-price substitute.

## Remaining limitations

1. No live Moroccan merchant feed or verified price provenance.
2. The `:3100` server process still serves the preceding build because process-kill approval was rejected; the final build is browser-verified on `:3106`.
3. Unknown dynamic catalogue/guide slugs stream the not-found UI with HTTP `200` + `noindex`; unknown top-level routes return `404`.
4. Full `next build` typecheck spawn is blocked by the sandbox; `tsc` is run separately.
5. Unused `scripts/dev-instrument.cjs` remains pending an approved deletion.
