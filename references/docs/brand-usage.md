# SAKK Brand Usage

> Derived only from `brand/` (read-only source of truth) plus the owner policies
> recorded in `AGENTS.md`. Nothing here is invented: every colour, size and rule
> below exists in `brand/README.md`, `brand/tokens/` or `brand/scale/`.
>
> Frontend home of the assets: `frontend/ui/src/assets/brand/` · React identity:
> `@sakk/ui` (`BrandMark`, `BrandWordmark`, `BrandLockup`, `BrandTile`).

## 1. Source of truth and status

- `brand/` is the **only** source of colours, fonts and the logo. It is read-only:
  copy from it, never modify it. Generated files (`logo/`, `tokens/`, `export/`,
  `pattern/`, `mockups-display-only/`) are rebuilt from `brand/src/`; hand edits
  are lost on the next generation.
- Status per `brand/README.md`: a proposal for review (CASE-20261129-042).
- Primary colour is an **open owner decision**: `#C8FF00` (owner document,
  recommended by the brand kit) vs `#B6FF00` (reading from the logo image). The
  frontend uses `#C8FF00`; changing it is a one-value change in `brand/` plus a
  regeneration, never a hand edit in the app.

## 2. Asset inventory

| Path in `brand/` | Content |
|---|---|
| `logo/mark/` | The mark alone: `sakk-mark.svg` (on dark), `-on-light`, `-black`, `-white`, `-currentColor`, tile variants (`on-dark-tile`, `on-lime-tile`, `tile-light`), clear-space variants |
| `logo/wordmark/` | Arabic wordmark `صكّ` (black / on-dark / on-light) |
| `logo/lockup/` | Horizontal and vertical lockups (Arabic), four colour variants |
| `logo/lockup-latin/` | The **only** lockups that contain `SAKK` |
| `logo/sakk-master.svg` | Master artboard (1920×1080, original coordinates) |
| `favicon/` | `favicon.svg`, `favicon.ico`, 16/24/32/48 PNG, `icon-192/512`, `maskable-192/512`, `apple-touch-icon` (180) |
| `export/` | Platform exports at the project's relative paths (frontend targets: admin, portal, web, site) |
| `export/email/` | `email-header-1200x400`, `signature-mark-192`, signature HTML |
| `export/share/og-image-1200x630` | Social share image |
| `export/general/`, `export/small/`, `export/store/`, `export/social/`, `export/print/` | Display, store and print applications |
| `pattern/` | Repeating mark pattern (dark / light / lime) |
| `mockups-display-only/` | Reflection and sheen - **display only, not the official flat mark** |
| `tokens/` | `sakk-brand.tokens.{css,json}`, `contrast.txt` |
| `scale/` | Space, radius, size, motion, font scale, status words (non-colour scale) |

## 3. Colour system

Full values: `brand/tokens/sakk-brand.tokens.css`. Roles:

| Token | Dark (default) | Light | Role |
|---|---|---|---|
| `bg` | `#090A09` | `#F6F6F2` | Page canvas |
| `surface` | `#171817` | `#FFFFFF` | Raised content surface |
| `surface-secondary` | `#202220` | `#ECEDE8` | Nested / muted surface |
| `border` | `#303330` | `#D8DAD4` | Decorative hairline only (contrast 1.25–1.55) |
| `border-strong` | `#6E726E` | `#7C807B` | Any border that identifies an interactive element |
| `primary` | `#C8FF00` | `#C8FF00` | Lime - brand accent, action surface |
| `primary-hover` | `#D9FF54` | `#B8EB00` | Hover |
| `primary-active` | `#28310D` | `#F0FFB8` | Pressed |
| `on-primary` | `#090A09` | `#090A09` | Ink on lime |
| `text` | `#F4F4F0` | `#090A09` | Primary text |
| `text-secondary` | `#9DA29D` | `#4C514C` | Secondary text |
| `text-muted` | `#606560` | `#606560` | **Decorative only** (fails 4.5:1) |
| `text-muted-readable` | `#868B86` | `#606560` | Muted text that must be read |
| `text-disabled` | `#606560` | `#858985` | Disabled controls (contrast-exempt) |
| `focus` | `#F4F4F0` | `#090A09` | Focus ring (neutral) |
| `success` / `success-surface` | `#5FD98A` / `#10261A` | `#0F6B36` / `#E3F4EA` | Positive state |
| `warning` / `warning-surface` | `#F5B83D` / `#2B2110` | `#744A00` / `#FBF0D6` | Attention |
| `danger` / `danger-surface` | `#FF7A70` / `#2E1614` | `#A8231A` / `#FBE7E5` | Error / destructive |
| `info` / `info-surface` | `#7DB8FF` / `#111F30` | `#0A579E` / `#E4F0FB` | Informational |

Binding contrast rules (`brand/tokens/contrast.txt`):

- **Lime never carries meaning alone on a light background** (1.18 on white,
  1.09 on light `bg`, 1.00 on light `surface-secondary`). It needs a neutral
  `border-strong` outline or a non-colour mark (ink drawing, check, word, dark
  rule). Drawings and knobs inside a lime area are ink, never white.
- `text-muted` is decoration; body copy uses `text-muted-readable`.
- `border` is decorative; interactive outlines use `border-strong`.
- Status colours are text/icon on their own `-surface`, never lime.

The app maps these to shadcn-style variables (`--primary`, `--background`, …) in
`ui/src/styles/globals.css`; the mapping is documented in `docs/design-system.md`
and in `brand/tokens/sakk-brand.tokens.json` under `app-css-variables`.

## 4. Typography

- Arabic: **IBM Plex Sans Arabic** 400 / 500 / 600 / 700, self-hosted in
  `ui/src/assets/fonts/` (SIL OFL, licence files beside the fonts). No CDN.
- Latin / numerals: **IBM Plex Sans** variable (same folder).
- Stack: `"IBM Plex Sans Arabic", "IBM Plex Sans", "Segoe UI", Tahoma, system-ui, sans-serif`.
- Scale (`brand/scale/sakk-scale.tokens.json`): caption 12 → bodySm 14 → body 16
  → titleSm 18 → title 20 → headline 24 → display 32; figures 20 / 44.
- The brand font files themselves carry no licence text (only an OFL link);
  the repository keeps `OFL-*.txt` next to the woff2 files.

## 5. The mark: geometry, clear space, minimum sizes

- Canvas `692 232.5 536 615` (536 × 615 units). One outline, one inner counter,
  `fill-rule="evenodd"`. The unit `u` = 49 (stroke thickness ≈ 8 % of height);
  the gap between the two triangles is 42 (6.8 %). Scale only with `transform`
  and `viewBox` - the `d` value never changes.
- **Clear space**: `2u` on every side (≈ 16 % of the mark height). The lockup
  files already include it; `*-clearspace.svg` exists for the mark alone.
- **Minimum size**: mark 24 px on screen / 8 mm in print. Mark inside a
  lockup: 24 px. The lockup containing `SAKK`: 48 px (at 24 px the Latin name is
  unreadable). 16 px only for the browser tab icon, with its own export.
- **RTL**: in the horizontal lockup the mark sits on the right (reading start)
  and the name to its left. Never mirror the mark itself.

## 6. Do / Don't

| Background | Use |
|---|---|
| Dark | `*-on-dark` (lime mark, name `#F4F4F0`) |
| Light | `*-on-light` (all ink), or the ink mark on a lime tile |
| One-colour print | `*-black` or `*-white` |

Never: stretch, squeeze, rotate, recolour, shadow or glow the mark, mirror it
horizontally, put a border around it (coloured borders are forbidden in every
interface), place it on a busy background, make it translucent or faded, alter a
head or the gap, or use lime on white as a logo or text.

## 7. Backgrounds policy

- **Flat surfaces only** (owner policy): no card containers, no grid/mesh
  backgrounds. Hierarchy comes from hairline dividers, spacing and type.
- No shadow or glow on the mark - ever.
- `pattern/` assets exist, but no app uses them: they are repeated-mark
  wallpaper, not part of the product UI. Any use needs owner approval.
- `mockups-display-only/` is never a UI asset (it is not the flat mark).
- Remaining decorative glows in the UI (`errors` poster, `install` shell) are
  soft brand-tinted blurs, not grid patterns; they are flagged for the owner's
  final call and are not sanctioned by the brand kit.

## 8. Per-surface rules

| Surface | Identity | Icons / static |
|---|---|---|
| `admin` | `BrandLockup` in the sidebar + `إدارة` badge | `public/favicon.svg`, `public/apple-touch-icon.png` |
| `portal` | `BrandTile` beside the business identity (the business name stays the label) | `public/favicon.svg`, `public/apple-touch-icon.png` |
| `web` (wallet PWA) | `BrandLockup` in the header / invite page | `public/favicon.svg`; manifest icons = brand favicon set; splash = mark on ink |
| `site` (Next.js) | `BrandLockup` in header, footer, mobile nav, checkout | `app/icon.svg`, `app/apple-icon.png`, `app/opengraph-image.png` |
| `install` | `BrandLockup` in the header | `public/favicon.svg` |
| `errors` | `BrandLockup` in every error header | `public/favicon.svg` |
| `emails` | Brand header and signature are CID images of `brand/export/email/*`, attached by the backend; the gallery previews the same files | `public/favicon.svg` |
| `@sakk/ui` | `BrandMark` / `BrandWordmark` / `BrandLockup` / `BrandTile` (the one geometry) | `src/assets/brand/*` (canonical copies) |

PWA icon rules: `icon-192/512` = any purpose, `maskable-192/512` = maskable
(art inside an 80 % circle), `apple-touch-icon` = 180 × 180 without alpha.
`theme_color` / `background_color` are the brand ink `#090A09`.

## 9. Pipeline

```
brand/  (read-only source)
   │  node scripts/sync-brand.mjs
   ▼
frontend/ui/src/assets/brand/         ← the one frontend home
   │  same run, identical checksums
   ▼
app static mirrors (public/, app/)   ← what hosting can actually serve
```

- Declare a new asset once in `frontend/scripts/sync-brand.mjs`; never copy a
  file by hand and never re-export a mark.
- `npm run brand:check` verifies every home and mirror against `brand/`
  (checksum). Run it before declaring a brand change done.
- The e-mail studio keeps its own copies under `emails/src/assets/brand/`
  because it does not depend on `@sakk/ui`; the same script and the same source
  produce them.
- React code imports the identity from `@sakk/ui` - no app draws the mark.

## 10. Documented exceptions

Static files that cannot read CSS custom properties may inline the exact brand
value, with a comment naming its token:

- `web/index.html` pre-paint background and `theme-color` (`#090A09` = `bg`).
- `web/public/offline.html` inlined dark tokens (renders with no network) and
  the mark path in its wordmark (no stylesheet is guaranteed offline).
- `theme-color` / manifest `background_color` / `theme_color` in every app
  (`#090A09` = `bg`).
- The e-mail studio's dark preview chrome mirrors the `.dark` block.
- Card artwork colours coming from the API (e.g. `#1f2937` in web test
  fixtures) are card-issuer data, not SAKK brand values.

## 11. Pre-release checklist

- [ ] `npm run brand:check` (from `frontend/`) passes.
- [ ] No hex outside `ui/src/styles/globals.css`, documented exceptions and
      non-brand data (`grep -rnE '#[0-9a-fA-F]{6}' frontend --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.next`).
- [ ] Every mark in the UI comes from `@sakk/ui` (no local SVG path).
- [ ] Favicon / manifest / metadata icons point at synced brand files.
- [ ] Gates: typecheck + build + tests for every touched workspace, Playwright
      for `site`, `web` and `install`.
