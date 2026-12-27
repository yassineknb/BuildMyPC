# Retailer operations

## Customer journey

The builder opens /shop with the current browser's part selections. The default comparison prefers confirmed stock, then orderable items and unconfirmed prices. It excludes reported sellouts. It chooses one matching offer per part and condition. A single-store subtotal can cover fewer than eight required parts. Shipping, assembly and personal overrides are excluded.

The quote draft includes component names, condition, requested services and a random BM reference. It excludes the saved build name, notes and budget. The recipient defaults to BuildMyPC. Four independent retailers are selectable via sales numbers published on their websites. Review numbers in src/lib/commerce.ts periodically. Remove contacts on request.

## Attribution

Seller links include three campaign parameters, utm_source=buildmypc, utm_medium=referral and utm_campaign=ma_parts. Keep source URLs in src/lib/market.ts clean so stock checks still match the original listings.

In Vercel Runtime Logs, search for **bmpc.intent**. Each event contains an action and a shop domain or buildmypc. Actions are offer, quote, assembly and partner. For example, an assembly event means someone opened a draft. The message can still be abandoned. Privacy signals and network failures can suppress events. Logs have limited retention and can contain test or duplicate activity. Do not bill on these events.

## Before accepting a paid referral

Agree in writing on eligible products, attribution period, included fees, cancellation rules, returns, settlement dates and a way to reconcile delivered orders. Ask stores to return a BM reference and order status without customer contact information. Count revenue only after payment. Update the site disclosures and any paid-link attributes before activating paid offers. Keep price ranking independent. Review asset permissions, including retailer photographs.

There is no checkout, payment processor, automated commission collection or retailer access to user data. No retailer is enrolled by appearing in the catalog.
