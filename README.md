# @aomi-labs/design

The Aomi design system — design tokens and core React components for the agentic, on-chain UX. This repo is the upstream source of truth; the published package feeds Aomi's product surfaces (the `AomiFrame` widget, the chat portal, and the docs site).

## Two halves, one repo

1. **The design system** (`src/`, `assets/`, `docs/`, `playground/`) — the brand's ground truth, published as this npm package.
2. **Marketing deliverables** (`deliverables/`) — the artifacts we ship outward (posts, decks, videos, doc pieces), tracked by the **marketing map** in aomi-scrum. Each deliverable's identity is a GitHub **issue** here; its lifecycle (idea → drafting → ready → delivered) is derived from repo reality. See [`deliverables/README.md`](deliverables/README.md) for the contract, [`TONE.md`](TONE.md) for the company voice.

Rule of thumb: defines the brand → system; the map should track it → `deliverables/<type>/`; makes deliverables → `skills/`; neither yet → `lab/`.

For video, the brand (voice, type, colour, title card, subtitles, outro, music, mix, delivery) is one kit: [`skills/aomi-video-kit`](skills/aomi-video-kit/guide.md). The [video skill](skills/aomi-video/SKILL.md) selects the production guides (`slide-to-video`, `eleven-announcer`, `make-aomi-video`) that render through it.

## What's in here

- **Tokens** — colors, typography, spacing, radius, elevation, and motion, authored as CSS custom properties (`src/tokens/tokens.css`) with a typed mirror for JS (`src/tokens/tokens.ts`).
- **Tailwind preset** — maps the tokens to Tailwind utilities so product code can use `bg-primary`, `text-ink-muted`, `rounded-pill`, etc. (`src/tailwind/preset.ts`).
- **Components** — `Button`, `Input`, and `Card` to start, built on the tokens with variants, states, and accessibility baked in.

## Brand foundations

The [Design Atlas](https://aomi-design-atlas.zhangyixin319.chatgpt.site/) has two layers.

**Illustration** belongs in a landing hero, permission introduction, launch image or video. Put a luminous pearl against an impossible horizon. Use fine lace, silk and chrome to show scale. Leave clear space around text and the logo.

**Product UI** keeps its existing density. Use flat surfaces, pill controls, 16px cards and 24px shells. Only a floating menu may use glass, on its own surface. Keep paper grain away from text. In a chat row, use a row-height Phosphor Regular icon from the widget catalog and a visible state label. Remove decoration that conveys no information. Stop motion at review and honor reduced motion.

| Color | Use |
|---|---|
| Ink `#1C171D` and paper `#FAF6EE` | Text and primary action on a paper page with white cards. Reverse on dark panels. |
| Cobalt `#233D69` | Light-mode logo, links and focus. Cobalt replaces the July sky accent. Keep selected rows pale blue. |
| Blue `#416CA3` and cyan `#82B5D1` | Blue gives illustrations depth. Cyan is decorative in light mode and the interactive accent in dark mode. |
| Pearl `#F4E3D9`, blush `#E6B7AE` and coral `#E87868` | Warm highlights. Save coral for one event. Use separate, labeled success, warning and danger states. |

Keep the [mark](assets/README.md#logo) and wordmark cobalt on light, paper on dark. Preserve the paths and the Source Serif 4 Semibold lockup. Never use black or place the logo on a sphere or ring.

Set headlines and the person’s own request in PT Serif. Use Geist for instructions and controls. Set amounts, hashes, addresses, fees and times in Geist Mono.

### Geometry

| Form | Meaning |
|---|---|
| Pearl | The person’s intent |
| Thread | A route |
| Orbit | Work in progress |
| Veil | Permission |
| Ripple | Submitted |
| Horizon | The estimate and the minimum |
| Broken thread | Interrupted |

## Install

```bash
pnpm add @aomi-labs/design
```

`react` and `react-dom` (v18+) are peer dependencies.

## Usage

Import the tokens once at your app root, then wire up the Tailwind preset:

```ts
// app entry (e.g. main.tsx / layout.tsx)
import "@aomi-labs/design/tokens.css";
```

```ts
// tailwind.config.ts
import aomi from "@aomi-labs/design/tailwind";

export default {
  presets: [aomi],
  content: ["./src/**/*.{ts,tsx}"],
};
```

```tsx
import { Button, Card, CardTitle, CardDescription, Input } from "@aomi-labs/design";

export function Example() {
  return (
    <Card>
      <CardTitle>Rebalance my portfolio</CardTitle>
      <CardDescription>One prompt away from action.</CardDescription>
      <Input placeholder="Ask Aomi anything…" />
      <Button>I'm a human</Button>
    </Card>
  );
}
```

### Dark mode

The token file ships a light and a dark theme. Toggle by adding `class="dark"` or `data-theme="dark"` to a parent element (typically `<html>`). Every semantic role and component re-themes automatically.

## Develop

```bash
pnpm install
pnpm typecheck   # type-check the source
pnpm build       # emit dist/ with tsup (ESM + d.ts)
pnpm dev         # watch-build
```

### Playground

A live Vite playground renders every component (and the color ramps, chat surface, and dark mode) straight from `src/`, with hot reload:

```bash
cd playground
pnpm install
pnpm dev          # opens http://localhost:5173
```

Editing anything under `src/` — tokens or components — updates the page instantly.

## Repo layout

```
src/
  tokens/      tokens.css (CSS vars) + tokens.ts (typed mirror)
  tailwind/    preset.ts  (Tailwind ↔ token mapping)
  components/  button, input, card
  lib/         cn() class merge helper
docs/
  tokens.md       token reference
  components.md    component reference
```

## Docs

- [Token reference](./docs/tokens.md)
- [Component reference](./docs/components.md)
- [Contributing](./docs/CONTRIBUTING.md)

## License

MIT © Aomi Labs
