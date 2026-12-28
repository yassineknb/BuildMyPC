# Deployment and operations

The consumer site works without an account. The original /admin is a local catalog demo and remains blocked in production. The independent /operations console uses server-only credentials. It returns 404 without configuration. No credentials are committed.

## Setup

1. Provision an empty Supabase project. Apply [the schema](operations.sql) once. Row-level security is enabled with no public policies. Verify both public roles lack table privileges. For standalone local testing, use Node 24+ and set BM_SQLITE to an absolute path outside the repository. This option is disabled on Vercel.
2. Set BM_SUPABASE_URL and BM_SERVICE_KEY in server environment settings. Use a Supabase secret for this dedicated project. Never put a service key in the browser or in a public variable.
3. Generate separate random 32-byte hex strings for BM_OWNER_TOKEN and optionally BM_ANALYST_TOKEN. Keep both private. Treat owner access as full read and write access. Analysts receive aggregate source rows without contact inquiries, agreements or free-text details. Access keys are sent only in request headers. A page reload ends the dashboard view. Rotate credentials by updating variables and redeploying.
4. Run npm ci, npm run lint, npm test and npm run build. Deploy main through the connected Vercel project. Set NEXT_PUBLIC_APP_URL to the actual public origin. Recheck /robots.txt, /sitemap.xml and the existing Google verification file.
5. Test anonymous denial, owner login and analyst write denial on a staging database. Verify hosting, privacy notices, contact consent, commercial permissions and any applicable notifications before accepting retailer submissions. Restrict dashboard access at the hosting layer for larger teams. The in-memory throttles apply per running instance.
6. Run the retention statement in operations.sql on a controlled schedule. Provide encrypted full database backups separately. Exports cover only the latest 1,000 records. Review retention with a qualified adviser before launch.

## What is measured

The builder records action counts, selected product IDs, suggested budgets, retailer destinations and random references. Do Not Track and Global Privacy Control suppress browser events. Event IDs deduplicate retries when storage is connected. Repeated identical browser events are suppressed for five seconds. Without a database, action names and destinations are available only in short-lived runtime logs. Home views are not unique visitors.

Store inquiries require an explicit submission. Email and WhatsApp open editable drafts. The app cannot confirm message delivery. A quote reference is reused in the tab for up to one day for the same list and recipient. Clicking a listing includes referral campaign parameters. Revenue requires manual reconciliation with retailer reports. No paid partners, subscriptions, ads or checkout are active.

An owner must record the written agreement before a confirmed, delivered or paid order for that shop. Record the actual commission and use a unique BM reference. Updating a reference replaces its status. Reconcile cancellations, expired leads and returns manually. Do not reuse an order ID for a different sale. The operations console summarizes current statuses and expenses. It is not an accounting ledger. Export snapshots before changing records. The original private offline tracker is independent.

Paid placements are disabled by an empty campaign list. Before use, validate written terms, disclosure text and links. Campaign IDs, retailer domains, product IDs, exact catalog URLs and ISO dates are checked against current listings. The product page shows a separate sponsored link only for confirmed stock inside its campaign dates. This leaves organic ordering unchanged.
