# sportclimbing.ir — Rock climbing and sport climbing unit

Site for **واحد سنگ‌نوردی و صعود ورزشی** / Rock climbing and sport climbing unit within Tehran Climbing School (مدرسه کوهنوردی تهران).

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

`npm run build` also syncs `dist/` into the **repo root** (`postbuild`) so GitHub Pages can keep serving from branch `main` / `/` with a root `CNAME` (`sportclimbing.ir`). Commit those published files with content changes.

## Shared design system / i18n

See [`docs/shared-kit.md`](docs/shared-kit.md).

## Content note

Course, program, event, report, news, and instructor lists stay empty until the owner supplies confirmed data. No outside organizational affiliations are claimed in site copy.

## Contact form

Posts to `me@kavehrs.com` via FormSubmit AJAX. See [`docs/contact-form.md`](docs/contact-form.md).
