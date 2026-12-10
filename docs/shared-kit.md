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

Fonts: Estedad (FA/AR) under `public/fonts/estedad/`; Latin Syne + Figtree.

## Mother link

Every page header/footer links to `https://climbingschool.ir`.
