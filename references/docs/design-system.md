# SAKK Design System (`frontend/ui` → `@sakk/ui`)

Central UI foundation consumed by every SAKK frontend app. shadcn/ui conventions
(`components.json`, `new-york`), Tailwind CSS v4, Radix primitives, RTL-first.

## Brand mapping (source: `brand/tokens/`)

| Design-system token | Brand token | Dark (default) | Light |
|---|---|---|---|
| `--primary` | `primary` | `#C8FF00` | `#C8FF00` |
| `--primary-foreground` | `on-primary` | `#090A09` | `#090A09` |
| `--primary-hover` | `primary-hover` | `#D9FF54` | `#B8EB00` |
| `--primary-active` | `primary-active` | `#28310D` | `#F0FFB8` |
| `--background` | `bg` | `#090A09` | `#F6F6F2` |
| `--card` | `surface` | `#171817` | `#FFFFFF` |
| `--secondary` / `--muted` / `--accent` | `surface-secondary` | `#202220` | `#ECEDE8` |
| `--border` / `--input` | `border` | `#303330` | `#D8DAD4` |
| `--border-strong` | `border-strong` | `#6E726E` | `#7C807B` |
| `--foreground` | `text` | `#F4F4F0` | `#090A09` |
| `--muted-foreground` | `text-secondary` | `#9DA29D` | `#4C514C` |
| `--destructive` | `danger` | `#FF7A70` | `#A8231A` |
| `--success` / `--warning` / `--info` | status fg | brand values | brand values |
| `--ring` | `focus` | `#F4F4F0` | `#090A09` |
| `--radius` | `control` 12px | `0.75rem` | `0.75rem` |

Font: **IBM Plex Sans Arabic** (Light 300 / Regular 400 / Medium 500 / SemiBold 600 / Bold 700),
self-hosted in `ui/src/fonts` with `@font-face`.

## Binding brand rules

- Dark is the default theme: apps set `class="dark"` on `<html>`.
- Lime is never text/icon on light backgrounds; use ink with underline for links on light.
- Borders are neutral; no colored borders.
- Button primary: `bg-primary` → `hover:bg-primary-hover` → `active:bg-primary-active`.

## Components

`badge, button, card, checkbox, dialog, dropdown-menu, empty-state, error-state,
input, label, radio-group, select, sheet (drawer), skeleton, sonner (toast), switch,
table, tabs, textarea, tooltip` + `cn()`.

Import everything from the package root:

```tsx
import { Button, Card, CardHeader, CardTitle, Input, EmptyState } from "@sakk/ui"
```

## App consumption

- CSS: `@import "@sakk/ui/styles.css";` then `@source "../../ui/src";` (path relative to the app CSS file).
- Tailwind v4 has no config file: tokens live in `@theme inline` inside `ui/src/styles/globals.css`.
- RTL: use logical utilities (`ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`); apps are `dir="rtl"`.
- Add new shadcn components inside `ui/src/components/ui` and export them from `ui/src/index.ts`;
  the design system is the only place shared components live.
- Components use relative imports internally (`../../lib/utils`) so consumers need no `@/` alias.
