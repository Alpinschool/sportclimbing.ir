# sportclimbing.ir architecture

Authoritative brief: Project store `docs/site-brief-fa.md` (Persian original). Shared kit: `packages/tcs-shared`. Unit wording: Project store `internal/unit-translations.md`.

## Stack

Astro static → `dist/`, then synced to the **repo root** for legacy GitHub Pages (`main` `/`) so the root `CNAME` (`sportclimbing.ir`) rebinds the custom domain. `public/CNAME` and root `CNAME` stay aligned. `.nojekyll` at root disables Jekyll processing. Actions `Deploy GitHub Pages` still uploads `dist/` for `*.github.io`.

Backup of pre-rebuild Jekyll site: branch `backup/pre-rebuild-2026-12-10`.

## Routing

| Locale | Prefix | Direction |
| --- | --- | --- |
| fa | `/` | RTL |
| en | `/en/` | LTR |
| ar | `/ar/` | RTL |
| fr | `/fr/` | LTR |
| de | `/de/` | LTR |

Pages: home, about, disciplines, courses, programs, reports, news, contact, 404 + empty states.

Public label: **واحد سنگ‌نوردی و صعود ورزشی** / Rock climbing and sport climbing unit. Fields: سنگ‌نوردی، دیواره‌نوردی و صعودهای ورزشی.

## Content lists

`src/data/sample.ts` holds empty arrays until confirmed entries are provided. No sample badges or disclaimer notices are shown in the UI.
