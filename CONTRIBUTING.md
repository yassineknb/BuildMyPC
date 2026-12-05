# Contributing

Thanks for improving BuildMyPC.ma. This project values correctness and data honesty over feature volume.

## Before you start

- Use Node.js **22+** and npm 10+.
- Open an issue for a non-trivial change so the approach can be agreed first.
- Never add a real merchant, seller, price, stock count or benchmark unless it has a verifiable public source and is labelled with its provenance.

## Local setup

```bash
git clone https://github.com/yassineknb/BuildMyPC.git
cd BuildMyPC
npm ci
npm run dev
```

## Required checks

Run these before every commit:

```bash
npm run lint
npm test
npm run build
```

CI runs the same commands on Node 22. A pull request is not ready while any of them fails.

## Code guidelines

- Keep domain logic in `src/lib/` pure and testable; keep components presentational.
- Preserve strict TypeScript. Do not introduce `any`, `@ts-ignore` or unused exports.
- Reuse the existing design tokens and primitives. Do not add a UI library or redesign a page for a small fix.
- Keep new dependencies exceptional; justify them in the pull request.
- Every user-facing string belongs in the message catalogs (`src/lib/messages/`) with French, Arabic and English keys.
- Maintain keyboard support, visible focus, reduced-motion behaviour and WCAG 2.2 AA-oriented contrast.
- Do not weaken the production admin gate, CSP, security headers or TLS settings.

## Data and pricing rules

- Demo prices must stay marked as `demo-estimate`; never present them as verified market values.
- New catalog parts require plausible, internally consistent specifications. Do not invent listings or availability.
- Compatibility rules must report a reason and a remedy, not just a boolean.
- Update `docs/methodology.md` when pricing or scoring semantics change.

## Commits and pull requests

- Use a clear, imperative subject, for example `fix: reject incompatible CPU sockets in upgrade plan`.
- Keep a pull request focused; unrelated refactors belong in a separate change.
- Describe the user-visible change, the checks you ran and any data-provenance decision.
- Add a targeted regression test when fixing domain logic.

## License

This repository does not grant an open-source license. Contributions are accepted into the project under its existing terms.