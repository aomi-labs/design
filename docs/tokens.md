# Token reference

All tokens live in `src/tokens/tokens.css` as CSS custom properties under the `aomi.tokens` layer, with a typed mirror in `src/tokens/tokens.ts`. Prefer the CSS variables / Tailwind classes in product code so runtime theming keeps working; reach for the TS objects only when you need a raw value in JS.

## Color

### Brand ramps

The public ramp names stay stable. Prefer semantic roles for UI so nested dark panels resolve their own colors.

- `cool` runs from white (0), through paper (50) and warm muted type (500), to ink (950). Dark panels mix ink and cobalt. White cards on paper need a border.
- `sky` runs from pale selection (100) through cyan (300) and blue (400) to cobalt (500). Use `--aomi-accent-interactive` for links and focus. It resolves to cobalt on light and cyan on dark.
- `pink` includes pearl (100), blush (300) and coral (500). Use it only in illustration and decorative highlights.
- `neutral` holds the warm scale for static artwork. The lilac scale is retired.

See the [brand guide](../README.md#brand-foundations) for artwork, type and motion.

### Status

`--aomi-success-500`, `--aomi-warning-500`, `--aomi-danger-500`, `--aomi-info-500`.

### Semantic roles

Use these in components rather than raw ramp steps — they flip between light and dark automatically.

| Role | Variable | Tailwind |
|------|----------|----------|
| Page background | `--aomi-bg` | `bg-bg` |
| Subtle background | `--aomi-bg-subtle` | `bg-bg-subtle` |
| Surface / card | `--aomi-surface` | `bg-surface` |
| Body text | `--aomi-text` | `text-ink` |
| Muted text | `--aomi-text-muted` | `text-ink-muted` |
| Subtle text | `--aomi-text-subtle` | `text-ink-subtle` |
| Border | `--aomi-border` | `border-border` |
| Strong border | `--aomi-border-strong` | `border-border-strong` |
| Primary | `--aomi-primary` (+ `-hover`, `-active`, `-subtle`) | `bg-primary` |
| Accent | `--aomi-accent` (+ `-hover`, `-active`, `-subtle`) | `bg-accent` |
| Selected row | `--aomi-accent-selected` / `--aomi-accent-selected-text` | `bg-accent-selected` / `text-accent-selected-text` |
| Interactive accent | `--aomi-accent-interactive` | `bg-accent-interactive` |
| Hover on subtle surfaces | `--aomi-state-hover` | `bg-state-hover` |
| Secondary text | `--aomi-text-secondary` | `text-ink-secondary` |
| Focus ring | `--aomi-ring` | `ring` |

### Chat surface

Use paper behind the conversation and a quiet fill for the user’s request. The assistant writes directly on the page. Dedicated roles include `--aomi-chat-bg`, `--aomi-chat-bubble-user(-text)`, `--aomi-chat-bubble-agent(-text)`.

## Typography

- **Display** — `--aomi-font-display` → PT Serif. Headings and user requests.
- **Sans** — `--aomi-font-sans` → Geist. UI and body.
- **Mono** — `--aomi-font-mono` → Geist Mono. Code, amounts, addresses, hashes, fees and times.
- **Wordmark** — `--aomi-font-wordmark` → Source Serif 4, SemiBold `600`. The "aomi" logo lockup only (`<Logo>`); not for body/headings.

Sizes `--aomi-text-xs … --aomi-text-5xl` (0.75rem → 3.25rem). Weights: regular `400`, medium `500`, bold `700`. Line heights and tracking exposed as `--aomi-leading-*` and `--aomi-tracking-*`.

> Fonts are referenced by name; load PT Serif, Geist, and Geist Mono in the consuming app (e.g. `next/font`, Fontsource, or a `<link>`). Load Source Serif 4 (weight 600) too if you use `<Logo>`. The tokens fall back to system serif/sans/mono if a face is missing.

## Spacing

4px base scale: `--aomi-space-{0,1,2,3,4,5,6,8,10,12,16}` (0 → 4rem).

## Radius

`--aomi-radius-{sm,md,lg,xl}` plus `--aomi-radius-pill` (`9999px`). The system is pill-first — interactive controls default to `pill`; cards and containers use `lg`/`xl`.

## Elevation & liquid glass

Drop shadows `--aomi-shadow-{sm,md,lg}`. For floating menus only, combine `--aomi-glass-bg`, `--aomi-glass-border`, `--aomi-glass-shadow` (inner highlight), and `--aomi-glass-blur` for `backdrop-filter`.

## Motion

Durations `--aomi-duration-{fast,base,slow}` (120 / 200 / 320ms) and easings `--aomi-ease-standard`, `--aomi-ease-emphasized`.


## Component roles

| Pair | Usage |
|---|---|
| `--aomi-state-hover-raised` on `--aomi-surface-raised` | Hovered menu row |
| `--aomi-accent-tint` with `--aomi-accent-outline` | Accent chips and callouts |
| `--aomi-overlay-border` on `--aomi-surface-2` | Floating menu or tooltip edge |
| `--aomi-on-danger` on `--aomi-danger-strong` | Label on a destructive button |

Check both themes in the playground’s [audit](../playground/public/theme-audit.html). Its 1.20 surface separation target is a design check. Body text must reach 4.5:1. Keep the standalone [inventory](../playground/public/inventory.html) fallbacks in sync with this palette.
