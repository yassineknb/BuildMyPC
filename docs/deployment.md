# Deployment

## Current deployment model

This release is a static-friendly Next.js application with client-side persistence. It has **no required environment variables**, no database connection and no authentication service. It can be deployed to any Node host or Vercel project that supports Next.js 16.

## Build and run

```bash
npm ci
npm run lint
npm test
npm run build
npm run start
```

The default port is 3000. Set `PORT` only if your host requires it.

### Restricted environments

Some Windows sandboxes deny `spawn`, which prevents Next.js build workers and npm package scripts that fork a child process. In that case:

- run `npm run lint` (strict `tsc --noEmit`) and `npm test` — both run without worker processes;
- run `npm run build` in a normal terminal or CI runner where child processes are permitted.

Do **not** set `typescript.ignoreBuildErrors` or disable checks to make a restricted build pass.

## Vercel

1. Import the repository.
2. Framework preset: Next.js. Build command: `npm run build`. Output: default.
3. No environment variables are required for the local-first demo.
4. Optional: add analytics only if your privacy policy and consent requirements are met. This app intentionally ships none.
5. After deployment, verify `/methodology`, `/builder`, `/catalog/[slug]`, a shared build URL, and the 404 page.

## Node host

```bash
npm ci --omit=dev
npm run build
NODE_ENV=production npm run start
```

Put a reverse proxy with TLS in front. Keep the admin route private at the network level if you extend it; it is still a local demo console and must not be treated as a secure back office.

## Security checklist

- Security headers are defined in `next.config.ts`; keep them when adding a CDN.
- No secrets are stored in the client bundle. Never add a database URL to a `NEXT_PUBLIC_` variable.
- Share links contain build selections only, never identity or prices of a verified source.
- The app uses no cookies for tracking and no third-party scripts.
- If you later enable PostgreSQL, use a pooled connection string, separate migration credentials, backups and least-privilege roles.

## Database phase (not active)

`prisma/schema.prisma` is a forward-looking model only. To activate it you must add Prisma, provision PostgreSQL, set `DATABASE_URL` server-side, create migrations, seed reference data, and move all price reads behind an authenticated API. The current UI must continue to work with the database disabled. Do not present seeded rows as verified market prices without a source record and review workflow.

## Operational checks

- Catalog counts and source statuses: `/admin` (local only).
- Pricing and compatibility policy: `/methodology`.
- Data reset: `/settings` → erase local data.
- Shared payloads: ensure `/builds/shared` remains `noindex`.
- Accessibility: keyboard-only pass, 200 % zoom, reduced motion, Arabic RTL.

## Rollback

The app has no server-side migration in this release. Rolling back is redeploying the previous build. Warn users that local builds are tied to the browser profile and are not migrated by a server rollback.