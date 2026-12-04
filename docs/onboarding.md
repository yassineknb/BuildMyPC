# Contributor and source onboarding

## Local setup

```bash
npm install
npm run lint
npm test
npm run dev
```

Use a normal terminal for `npm run dev`/build; sandboxed hosts may deny the child processes Next.js requires. The demo app needs no database and no API keys.

## Conventions

- French is the primary UI language; Arabic is RTL; English is supported. Technical product names stay untranslated.
- Prices are MAD, formatted with `formatMad`; never hardcode a currency or locale format in a component.
- Add every UI string to `src/lib/messages/` for all three locales and register the module in `src/lib/messages/index.ts`. The i18n test fails on a missing literal key.
- Keep domain logic pure and in `src/lib`. Components should derive values, not duplicate formulas.
- Use `null` for unknown prices, compatibility or dates. Do not use `0` as a stand-in.
- Run `npm run lint` and `npm test` before proposing a change.

## Adding a demo product

1. Add a seed in the relevant `src/lib/data/*.ts` file using the category helper.
2. Provide stable, realistic technical fields: socket, memory type, form factor, wattage, dimensions, connectors.
3. Set `price.newPrice`, `price.usedPrice`, ranges, `lastChecked` and `priceType: "demo-estimate"`.
4. Keep confidence `low` unless a documented verification exists. Never claim a seller or stock.
5. Add or update tests if the product affects compatibility, budget selection or the estimator.
6. Run the catalog, builder and comparison pages manually.

## Connecting a real source

A real source is a product and legal decision, not a scraper. Required before any code is merged:

1. **Written permission** — the retailer, marketplace or community owner authorizes the exact use and redistribution.
2. **Provenance** — every observation records source id, URL or receipt reference, capture time, method and reviewer.
3. **Normalized mapping** — vendor SKU to catalog product, with duplicate handling and a rejection path.
4. **Freshness** — cadence, stale threshold and an explicit fallback label when stale.
5. **Legal review** — terms of service, robots policy, personal data and competition rules. No CAPTCHA solving, login sharing or rate-limit bypassing.
6. **Moderation** — flagged observations cannot influence displayed prices until reviewed.
7. **Rollback** — disable the source and restore demo/reference behavior without a redeploy.

Do not present a seeded or partially verified observation as a current market quote. The UI must show source, date and confidence with every price.

## Review checklist

- [ ] No invented seller, listing, stock, discount, availability, FPS, benchmark or verified history.
- [ ] Demo badges and disclaimers remain visible where prices appear.
- [ ] Compatibility errors are blocking; warnings are explained.
- [ ] Budget and PSU calculations are deterministic and tested.
- [ ] Share/export payloads carry the demo note and reject malformed input.
- [ ] FR/AR/EN keys complete; RTL layout intact; no untranslated French-only labels in new UI.
- [ ] Keyboard focus, contrast, reduced motion and 200 % zoom checked.
- [ ] No secrets, no paid AI API, no CAPTCHA or terms bypass, no unnecessary network calls.
- [ ] `npm run lint` and `npm test` pass.

## Data changes that require a methodology update

Update `docs/methodology.md` and the `/methodology` page whenever you change: price formula, confidence levels, age/condition coefficients, compatibility severity, performance weights, Smart Build rules, upgrade priority or source policy.