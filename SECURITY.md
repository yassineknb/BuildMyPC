# Security Policy

## Supported version

Security fixes are applied to the `main` branch. Older commits and forks are not supported.

## Reporting a vulnerability

Please report vulnerabilities **privately** through GitHub:

1. Open the repository’s **Security** tab.
2. Choose **Report a vulnerability** (GitHub private vulnerability reporting).
3. Include affected routes or files, reproduction steps, impact and any suggested fix.

Do not open a public issue, discussion or pull request for an unfixed vulnerability. Do not include real secrets, tokens or personal data in a report.

You can expect an initial acknowledgement, a severity assessment and a coordinated disclosure once a fix is available. No bug bounty is offered.

## Scope and security model

- **Local-first by design.** Builds, preferences and price overrides live in the browser’s `localStorage`. The app has no accounts, server sessions, uploads or background sync in this release.
- **No production admin.** The local demonstration console at `/admin` has no authentication. `src/proxy.ts` returns a hard 404 for `/admin` and `/api/admin/*` in production, and the page itself calls `notFound()`. Do not re-enable it publicly without adding real authentication and authorization.
- **No administrative API.** This release exposes no `/api/admin` route; the proxy matcher covers the path if one is added later.
- **Secrets.** Only `.env.example` is tracked. Never commit `.env` files, tokens, credentials or private keys. `NEXT_PUBLIC_*` values are public by definition.
- **Headers.** `next.config.ts` sets CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`.
- **No scraping or bypass.** Contributions that scrape marketplaces, bypass CAPTCHAs or misrepresent seller data are rejected.

## Dependency hygiene

```bash
npm audit --omit=dev
```

Keep the lockfile committed and update dependencies deliberately. Report a vulnerable transitive dependency with the audit output and the affected path.