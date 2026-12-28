# Morocco platform audit · baseline 2f319c5

The release preserves the existing homepage, 3D scene, saved builds, languages and styling. The audited tree uses Next.js App Router, TypeScript, React, Zustand, Three.js, browser storage and Vercel. The baseline has 90 tests.

| Area | Existing implementation | Gap and decision |
|---|---|---|
| Parts | Local IDs, 167 URLs, 26 model files, seller and condition data, validated prices and deduplication by URL | Some shops block requests. A listing is not verification of stock. No new scraping. Use canonical part IDs for authorized merchant imports. |
| Prices | Polling from the open page, freshness window, browser history and price targets | No persistent cross-device watch service. Keep observations tied to seller and condition. |
| Builder | Guided and manual builds, compatibility, benchmarks, estimated watts, 3D rotation and part isolation, comparison, saved and shared PCs | Reuse the engines. Avoid invented benchmark and airflow claims. |
| Commerce | Seller tags, optional affiliate map, partner form and buyer-initiated WhatsApp drafts, local settlement file | No active deals, payment processor or authenticated merchant. Respect recipient choices, compare actual responses and keep private functions off production. |
| Data | Prisma schema without a runtime Prisma client. Browser builds, Vercel events, production admin blocked. Existing Supabase project separate | No destructive schema change. Keep private pilot records isolated. Do not expose Vercel secrets or store personal data by default. |
| Discovery | Static sitemap, catalog and guides, French, English, RTL Arabic | Add Darija support on core journeys, targeted guides and a budget assistant. |
| Growth | Aggregate click intents only | Never bill a click as a conversion. Merchant reconciliation and consent remain necessary. |
| Payments | No signed merchant contracts, payment credentials, business or tax details supplied | Keep all checkout, subscriptions, paid placements and Pro disabled until approval. |

Read [CNDP website guidance](https://www.cndp.ma/conformite-des-sites-web/) and [Moroccan consumer information](https://www.mcinet.gov.ma/fr/content/protection-du-consommateur). Get Moroccan review of collection notices, legal entity, registrations, retention, international hosting, returns, consumer terms and tax treatment before a commercial launch. This audit does not certify compliance.

## Customer workflows

- Open /assistant. Type a short phrase such as “بغيت نبرمج بـ 12000 درهم”. Review the editable fields. The local parser maps common phrases to existing use cases. It does not call a hosted LLM. It runs the standard generator, recomputes compatibility and budget, and counts current in-stock seller matches. An estimate is not a verified full cart. Check stock and price before ordering. The electricity tool uses the entered tariff and average wall draw for a 30-day estimate.
- Select a build, then open /shop. Choose a recipient. The message preview can include a city, pickup, budget, assembly and alternatives. An optional email requires explicit permission for that recipient. It is excluded when changing recipients. WhatsApp still handles the draft and recipient. Links can expose their contents to the destination service.
- Compare real responses using the same components. Enter delivery, assembly, expiry and warranty. Replies stay in this browser under the selected product IDs and conditions. Check service level, city and pickup before choosing. Choosing marks a local preference. It never submits an order. Print the request and expanded comparison to PDF.
- Stock alerts and seller-specific daily changes rely on recent observations in the open browser. They do not send email, SMS or push notifications. The site retains up to 30 daily observations per seller URL. A price drop is measured against a previous day, not an advertised retail discount.
- The Darija option uses Arabic direction and falls back to Arabic outside translated journeys. /maroc/fr, /maroc/ar, /maroc/ary and /maroc/en are localized hubs. Detailed new articles are French. Referral counting is opt-in at /privacy. Standard server access logs may still exist.

## Private pilot

Keep production private tools off. The server rejects the pilot on Vercel even when environment variables are supplied. On a trusted machine with Node 24 or newer, run npm ci, npm run build, then start Next on loopback with BM_LOCAL_PILOT=1 and a unique, high-entropy BM_PILOT_OWNER secret of at least 40 characters from a local secret manager. Use npm run start -- --hostname 127.0.0.1 --port 3294 and open http://127.0.0.1:3294/pilot. Never commit keys, use NEXT_PUBLIC for them, or expose this pilot through a tunnel.

1. Register a shop. Keep the generated shop key private. The database stores only its digest. Access keys are held in page memory during a session. Sign out when finished. There is no self-service recovery. Verify domain control, business identity, contact, return terms, pricing and disclosure offline.
2. The owner reviews submissions, sets the rate and fee, then verifies a shop. Merchants can access only their own data. Plan prices are editable suggestions. No checkout, automatic recurring billing or paid feature enforcement is active.
3. Use an approved shop key to submit an authorized inventory snapshot. The header is product,condition,price,stock,warranty,url. Use the canonical ID from the catalog, new or used, a positive decimal MAD price, available/order/sold, warranty terms and an HTTPS product URL hosted on the registered domain. Quoted commas and escaped quotes are supported. One record per line. Each validated upload replaces the entire shop snapshot in one transaction. The same JSON POST action op=feed accepts csv and authorized=on with the shop bearer key and loopback origin. It does not fetch arbitrary URLs.
4. Add delivery fees for specific cities. The local comparison considers new in-stock items from complete single-store baskets with known shipping and snapshots under 24 hours old. No automatic publication to the consumer catalog. No assumption that an uploaded quote was independently checked.
5. Record a buyer-approved request using a BM reference and comma-separated product IDs. Do not enter customer contact details. The shop can price a request and dispute it. Administrators review duplicate flags and qualify leads. Repeat references and identical same-city baskets within 24 hours are blocked. Human follow-up is required to avoid treating shared preferences as fraud.
6. Reconcile delivered sales using evidence from the shop. Mark only received amounts paid. Rejected and refunded charges drop from revenue. The ledger records whole refunds and manual expenses. Print pro formas for review. They have no legal invoice status. There is no payment request or automated payout.
7. Local campaigns, proposed reviews and build text are moderated manually. Campaign counters require verified manual entries. Only approved campaigns can record activity within their cap. Public placements are off. Neither payment nor approval affects organic ranking.

SQLite creates only .pilot/market.sqlite and two new versioned tables. The original Prisma schema, production databases and existing customer records are untouched. The pilot uses a single transactional snapshot with a separate digest table. Back up the directory with the server stopped. Protect it with OS access controls. The pilot is for low-volume local evaluation. Do not use it as a public multi-tenant server. For production require managed accounts, key recovery, role policies, rate limits, immutable audit trails, backups and merchant consent records.

## Release gates

- Per-store affiliate parameters require a signed agreement, a public tracking code and merchant-side conversion reporting. The merchant dashboard is not connected to live store systems or WhatsApp. Public campaigns, real conversions, visitor-level analytics, public review submissions, shared galleries and account registrations remain off. The local pilot contains settlement reports, not a web analytics warehouse.
- The test billing module has an inactive provider, a test-only signed event verifier and idempotent invoice transitions. Never expose this test protocol as a payment webhook. Integrate the approved Moroccan provider’s official hosted checkout and webhook verifier after onboarding. Persist callback IDs transactionally. Review tax, refund and cancellation handling before launch.
- Pro and paid subscriptions remain disabled. No paid AI, CFD simulation, additional licensed 3D models or automatic premium access have been introduced.
- Re-run npm test, npm run lint and npm run build before publishing. Test fixtures use reserved domains and isolated data only.
