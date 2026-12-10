# sportclimbing.ir — Sport Climbing Unit

Unit site for **واحد سنگ‌نوردی ورزشی** / Sport Climbing Unit within Tehran Climbing School.

- Stack: Astro (static) + TypeScript + shared kit in `packages/tcs-shared`
- Locales: `fa` (default at `/`), `en`, `ar`, `fr`, `de`
- Deploy: GitHub Pages (`CNAME` → `sportclimbing.ir`), workflow in `.github/workflows/deploy.yml`
- Backup of pre-rebuild Jekyll site: branch `backup/pre-rebuild-2026-12-10`
- Mother site: https://climbingschool.ir

## Run locally

```bash
npm install
npm run dev            # http://localhost:4321
npm test
npm run build && npm run preview
```

## Shared design system / i18n

See [`docs/shared-kit.md`](docs/shared-kit.md).

## Content note

Courses, instructors, dates, prices, contacts, programs, events, and reports are **sample / replaceable** until the owner supplies confirmed data. No outside organizational affiliations are claimed in site copy.
