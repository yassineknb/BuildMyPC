# Data and pricing methodology

## Non-negotiable rules

1. A displayed price is an **estimate**, never a quote, an offer or a stock signal.
2. No seller, shop, listing, discount, availability or verified history is invented.
3. No FPS, benchmark, temperature or real-world performance result is fabricated.
4. Demo data is labelled at the point of use and in exports/share payloads.
5. A missing price is shown as unavailable, not as zero or a guessed midpoint.
6. Real source activation requires written permission, stable product mapping, a date and traceability.

## Shipped dataset

Source id: `demo-reference`, type `reference`, status `demo`, confidence default `low`. Products carry:

- `price.newRange` and `price.usedRange` in MAD, or `null` where unavailable;
- `price.newPrice` / `price.usedPrice` demo anchors used by the UI;
- `price.lastChecked` (simulated date);
- `price.priceType = "demo-estimate"`;
- a short demo history series where relevant.

The catalog is deliberately seeded to exercise compatibility rules and budgets. It is not a market survey and its counts must not be presented as market coverage.

## Effective price

```text
effectivePrice(product, condition, overrides):
  if overrides[product.id] has a numeric price for condition → use it
  else if condition = new → product.price.newPrice
  else → product.price.usedPrice
  missing → null
```

Overrides are local, visible in the UI, marked with a badge and stored in the browser. An override does not modify the shipped catalog or create a market claim.

## Build totals

```text
known price  = effectivePrice(selection, mode)
newTotal     = Σ effectivePrice(selection, "new")
usedTotal    = Σ effectivePrice(selection, "used")
build total  = Σ effectivePrice(selection, mode)
savings      = max(0, newTotal − usedTotal)
```

Only known prices are summed. `knownPrices` and `totalSlots` expose coverage. Budget usage is total ÷ budget, rounded; it is not capped silently.

Hybrid mode means used CPU, GPU and RAM, with new motherboard, storage, PSU, case, cooling and peripherals. The compatibility engine is run on resolved products regardless of condition.

## Compatibility

Checks are evaluated against structured catalog fields:

| Check | Severity |
| --- | --- |
| CPU socket ≠ motherboard socket | error |
| RAM type ≠ board memory type | error |
| Modules > board slots or capacity > board maximum | error |
| Case does not support board form factor | error |
| GPU length > case clearance | error |
| Air cooler height > case clearance | error |
| PSU wattage below recommended / missing connector | error |
| Single-channel high-capacity RAM | warning |
| DDR5 speed needs validation | warning |
| Tight GPU clearance (< 25 mm) | warning |
| BIOS note requiring update | warning |
| Missing selected categories | info / insufficient |

The score is a relative heuristic from 0 to 100. It is not a certificate and does not replace the motherboard manual, PSU documentation or physical fitting.

Power estimate:

```text
base 28 W
+ CPU load, GPU load, fans, networking
+ 22 W motherboard
+ max(4, RAM TDP)
+ max(3, storage TDP)
+ max(3, cooler TDP)
+ 15 % of monitor load
+ 2 W keyboard + 1 W mouse
recommended PSU = max(GPU recommended PSU, ceil(load × 1.55 / 50) × 50)
```

## Performance scoring

Scores are deterministic, relative and based on documented catalog characteristics. Use-case weights are published in `USE_CASE_WEIGHTS`. There are no simulated FPS, no timed benchmarks and no claims about a specific game or application build.

## Smart Build

Input: budget, use case, buying mode, optional CPU/GPU brand preference, resolution and peripherals.

Rules:

- new = all new; used = all used (where a used price exists); hybrid = used CPU/GPU/RAM, new other parts.
- Candidates are filtered for basic compatibility before scoring.
- Only budget-feasible configurations are returned, at most three (performance, value, reliability/upgrade).
- Ties are broken by stable catalog order, never by randomness.
- If nothing fits, return zero configs, `limited: true` and the minimum viable budget, rather than a fantasy build.

## Resale estimator

```text
adjusted line = round10(used reference × age factor × condition factor)
mid           = Σ adjusted line
low           = round10(mid × 0.90)
high          = round10(mid × 1.12)
```

Age factors: ≤1 year 0.92; ≤2 0.82; ≤3 0.72; ≤4 0.62; otherwise 0.52.
Condition factors: excellent 1.0; good 0.9; fair 0.75.

The result is indicative, not an appraisal. Warranty, exact model, dust, coil whine, battery health (laptops), box and invoice can move the real price materially.

## Upgrade advisor

Per-use-case priority lists identify the likely bottleneck. Candidates are drawn from the catalog with a used/new price within the remaining budget and a compatibility status other than `incompatible`. A suggestion is kept only when its projected score gain is at least 3 points. The plan never exceeds the budget and exposes the remaining amount and completeness flag.

## Price history

The chart is built from the product's demo series. It is not a daily observation feed, not a seller price and not proof of availability. Axis labels and captions identify it as a demo series. Gaps are not interpolated.

## Source policy

| Source | Status | Policy |
| --- | --- | --- |
| BuildMyPC reference dataset | demo | Shipped seed, clearly labelled |
| Authorized retailer feeds | not connected | Requires written permission and stable mapping |
| Avito manual observations | manual only | Human-reviewed; respect terms; no scraping |
| Community observations | needs review | Moderation, evidence, duplicate checks before use |

Enabling any real source requires: written permission, a provenance record, a timestamp, a normalized product mapping, a freshness SLA and a rollback path. No robots or terms bypassing, CAPTCHA solving or credential sharing will be accepted.