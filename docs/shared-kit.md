# Shared kit usage (sportclimbing.ir)

Copied from the mother site (`climbingschool.ir` / `packages/tcs-shared`) per `docs/shared-kit.md` there.

## Local copy

```
packages/tcs-shared/
  locales.ts          # section route keys (includes disciplines; no library)
  i18n/*.json         # section UI catalogs
  styles/tokens.css   # --tcs-* with warmer sport accents
  styles/base.css
```

## Sport accent overrides

| Token | Mother | Sport section |
| --- | --- | --- |
| `--tcs-fir` | lichen green | warm coral `#c45c2c` |
| `--tcs-ice` | glacier blue | sandstone amber `#e08a4e` |
| `--tcs-snow` / mist | cool slate snow | warmer chalk surfaces |

Fonts:

- FA/AR headings: Lalezar, `public/fonts/lalezar/Lalezar-Regular.woff2` (`--tcs-font-fa-display`). It has a single weight, so headings use `font-weight: 400`. The file is Google Fonts v1.004 with an empty U+200C (ZWNJ) glyph added.
- FA/AR body and UI: Vazirmatn, `public/fonts/vazirmatn/Vazirmatn-Variable.woff2` (`--tcs-font-fa`)
- Vazirmatn is variable (`wght` 100–900). Both are self-hosted and under the SIL Open Font License; each folder carries its `OFL.txt`.
- FA/AR pages preload both files and load no third-party fonts. Never add letter-spacing to FA/AR text.
- Latin pair: Syne (display) + Figtree (UI), loaded on LTR pages only.

## Mother link

Every page header/footer links to `https://climbingschool.ir`.
