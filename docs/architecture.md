# sportclimbing.ir architecture

Authoritative brief: Project store `docs/site-brief.md`. Shared kit: mother PR `packages/tcs-shared` (copied here).

## Stack

Astro static → `dist/`, GitHub Pages. `public/CNAME` = `sportclimbing.ir`. `public/.nojekyll` present.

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

Public label: **بخش صعودهای ورزشی** / Sport climbing section (see Project terminology glossary).

## Sample content

`src/data/sample.ts` — all marked `sample: true` with UI badges/notices.
