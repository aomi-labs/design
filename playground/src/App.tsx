import observatory from "../../assets/illustration/observatory.svg";
import { useEffect, useState } from "react";
import {
  Badge,
  Brandmark,
  Logo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from "../../src";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-2xl font-normal tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Up-arrow glyph for the composer send button. */
function SendArrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  );
}

/** Minimal lucide-style line icon — renders one or more path `d` strings. */
function Ic({ d, className = "size-4" }: { d: string[]; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {d.map((p, i) => (
        <path key={i} d={p} />
      ))}
    </svg>
  );
}

// Icon paths (lucide): wallet, swap, layers, link — one per suggestion.
const SUGGESTION_ICONS = [
  ["M20 12V8H6a2 2 0 0 1 0-4h12v4", "M4 6v12a2 2 0 0 0 2 2h14v-4", "M18 12a2 2 0 0 0 0 4h4v-4Z"],
  ["M8 3 4 7l4 4", "M4 7h16", "M16 21l4-4-4-4", "M20 17H4"],
  ["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"],
  ["M9 17H7A5 5 0 0 1 7 7h2", "M15 7h2a5 5 0 1 1 0 10h-2", "M8 12h8"],
];
// Control-bar icons: network (ETH diamond), model (auto sparkle), app (grid).
const NET_ICON = ["M12 2 6 12l6 4 6-4Z", "M12 16v6"];
const AUTO_ICON = ["M12 3v18", "M3 12h18", "m6 6 12 12", "m18 6-12 12"];
const APP_ICON = ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M14 14h7v7h-7z", "M3 14h7v7H3z"];
const CHEVRON = ["m6 9 6 6 6-6"];
// Theme toggle glyphs (lucide): moon (→ go dark), sun (→ go light).
const MOON_ICON = ["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"];
const SUN_ICON = [
  "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  "M12 2v2",
  "M12 20v2",
  "M4.9 4.9l1.4 1.4",
  "M17.7 17.7l1.4 1.4",
  "M2 12h2",
  "M20 12h2",
  "M4.9 19.1l1.4-1.4",
  "M17.7 6.3l1.4-1.4",
];

/** Fixed top-right dark-mode switch — toggles `.dark` on <html>. */
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <button
      type="button"
      role="switch"
      onClick={() => setDark((v) => !v)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-checked={dark}
      /* 32px tall — the same box as an icon button, so a header row of
         controls shares one baseline. */
      className="fixed right-4 top-4 z-50 h-8 w-14 rounded-full border border-border bg-bg-subtle transition-colors hover:border-border-strong"
    >
      <span
        style={{ left: dark ? 27 : 3 }}
        className="absolute top-1/2 flex size-[26px] -translate-y-1/2 items-center justify-center rounded-full bg-ink text-[var(--aomi-ink-text)] transition-[left] duration-200"
      >
        <Ic d={dark ? MOON_ICON : SUN_ICON} className="size-[15px]" />
      </span>
    </button>
  );
}

/** A borderless ghost control pill (network / model / app), as in the portal. */
function CtrlPill({ icon, label }: { icon: string[]; label: string }) {
  return (
    <span className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs text-ink-muted">
      <Ic d={icon} className="size-3 opacity-60" />
      <span className="truncate">{label}</span>
      <Ic d={CHEVRON} className="size-3 opacity-50" />
    </span>
  );
}

const SUGGESTIONS = [
  { title: "Show my wallet balances", sub: "and positions" },
  { title: "Swap 1 ETH to USDC", sub: "with the best price" },
  { title: "Stake half of my ETH", sub: "in the highest yield pool" },
  { title: "Bridge 100 USDC", sub: "from Ethereum to Arbitrum" },
];

const APPS = [
  {
    name: "Across",
    tag: "Cross-chain",
    desc: "Cross-chain bridging and swap routing across ecosystems.",
  },
  {
    name: "CoW Protocol",
    tag: "DEX",
    desc: "MEV-aware swaps routed through batch auctions.",
  },
  {
    name: "DefiLlama",
    tag: "Analytics",
    desc: "Protocol analytics for TVL, yields, volumes, and stablecoins.",
  },
];

/**
 * Static, non-interactive recreation of the aomi.dev hero — the chat composer
 * and the agentic-app cards. The visual target the design system calibrates to.
 */
function LandingReference() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Badge variant="eyebrow" size="md">
          Reference
        </Badge>
        <span className="text-sm text-ink-muted">
          Static mirror of the portal chat — not interactive
        </span>
      </div>

      {/* Themed mirror — flips with the page via semantic tokens. */}
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-6">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex flex-col gap-3 rounded-composer border border-[var(--aomi-composer-border)] bg-[var(--aomi-composer-bg)] p-3">
            {/* 2×2 suggestion grid */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <div
                  key={s.title}
                  className="rounded-xl border border-border bg-bg-subtle px-4 py-3"
                >
                  <div className="text-[13px] font-medium text-ink">
                    {s.title}
                  </div>
                  <div className="text-[12px] text-ink-muted">{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Input line (static placeholder) */}
            <div className="px-2 pt-1 text-[15px] text-ink-muted">
              Send a message…
            </div>

            {/* Toolbar: selects + circular send */}
            <div className="flex flex-wrap items-center gap-2 px-1">
              {["ETH · Solana Mainnet", "Auto", "All Apps"].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 rounded-pill border border-border px-3 py-1 text-[13px] text-ink"
                >
                  {label}
                  <span className="text-ink-muted">⌄</span>
                </span>
              ))}
              <span
                className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-pill bg-primary text-[var(--aomi-text-on-brand)]"
                aria-hidden="true"
              >
                <SendArrow />
              </span>
            </div>
          </div>

          {/* Dashed connect affordances */}
          <div className="mt-4 flex gap-2">
            <span className="rounded-pill border border-dashed border-border bg-bg-subtle px-5 py-2 text-[13px] font-medium text-ink-muted">
              EVM Connect
            </span>
            <span className="rounded-pill border border-dashed border-border bg-bg-subtle px-5 py-2 text-[13px] font-medium text-ink-muted">
              SOL Connect
            </span>
          </div>
        </div>

        {/* Section heading with the signature serif-italic accent */}
        <div className="pt-2">
          <Badge
            variant="eyebrow"
            size="md"
            className="border-border text-ink-muted"
          >
            Apps
          </Badge>
          <h2 className="mt-3 font-display text-4xl font-normal tracking-tight text-ink">
            Explore an ecosystem of{" "}
            <span className="italic">Agentic Applications</span>
          </h2>
          <p className="mt-1 text-ink-muted">
            Transact on the Aomi Apps built by our team and community
          </p>
        </div>

        {/* App cards: flat / pink-tinted alternating, 16px radius */}
        <div className="grid gap-4 sm:grid-cols-3">
          {APPS.map((app, i) => (
            <Card
              key={app.name}
              variant={i % 2 === 1 ? "tinted-pink" : "flat"}
              padding="lg"
            >
              <div className="flex gap-2">
                <Badge variant="solid">{app.tag}</Badge>
                <Badge variant="success">Open access</Badge>
              </div>
              <h3 className="mt-4 font-display text-2xl font-normal tracking-tight text-ink">
                {app.name}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{app.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <main className="min-h-screen bg-bg px-6 py-12 text-[var(--aomi-text)]">
      <ThemeToggle />
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <header className="flex flex-col gap-3">
          <Logo size={40} />
          <div>
            <h1 className="font-display text-4xl font-normal tracking-tight">
              Aomi design system
            </h1>
            <p className="mt-1 text-ink-muted">
              One prompt away from action — token + component playground.
            </p>
          </div>
        </header>

        <Section title="Brand">
          <div className="flex flex-col gap-6">
            {/* Logo lockup — Source Serif 4 SemiBold. Swatches stay fixed
                light/ink in both themes; each pins its own logo color. */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-center rounded-lg border border-cool-200 bg-cool-0 px-8 py-10 text-sky-500">
                <Logo className="text-inherit dark:text-inherit" size={44} />
              </div>
              <div className="flex items-center justify-center rounded-lg border border-cool-800 bg-cool-950 px-8 py-10 text-cool-50">
                <Logo className="text-inherit dark:text-inherit" size={44} />
              </div>
            </div>
            {/* Company signature — "aomi labs" lockup, light + ink */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-center rounded-lg border border-cool-200 bg-cool-0 px-8 py-10 text-sky-500">
                <Logo className="text-inherit dark:text-inherit" size={44} text="aomi labs" />
              </div>
              <div className="flex items-center justify-center rounded-lg border border-cool-800 bg-cool-950 px-8 py-10 text-cool-50">
                <Logo className="text-inherit dark:text-inherit" size={44} text="aomi labs" />
              </div>
            </div>
            {/* Mark-only, size ramp — inherits the themed text color */}
            <div className="flex flex-wrap items-end gap-8">
              {[24, 32, 48, 72].map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <Brandmark size={s} title="Aomi" />
                  <span className="text-xs text-ink-muted">{s}px</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Illustration">
          <figure>
            <img
              src={observatory}
              alt="A pearl above a blue horizon with a coral bead tracing an orbit"
              width={1440}
              height={380}
              className="w-full rounded-lg"
            />
            <figcaption className="mt-3 text-sm text-ink-muted">
              The observatory · Pearl for intent, thread for route, orbit for work in progress.
              Keep this artwork in a hero or video, outside the controls.
            </figcaption>
          </figure>
        </Section>

        <LandingReference />

        <Section title="Buttons">
          {/* Two shape families, not six loose variants. Shape says WHERE the
              action lives; fill says how loud it is. */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2.5 text-xs text-ink-muted">
                Pill pair · page level — ink commit beside a neutral dismiss
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="primary">Manage account</Button>
                <Button variant="outline">Cancel</Button>
                <button
                  type="button"
                  className="h-[34px] rounded-full border border-transparent bg-[var(--aomi-danger-strong)] px-4 text-[13px] font-medium text-[var(--aomi-on-danger)] transition-opacity hover:opacity-90"
                >
                  Remove
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-ink-muted">
                Destructive borrows the ink commit&apos;s pill and size, and swaps the
                fill for red — same weight of action, opposite consequence.
              </p>
            </div>
            <div>
              <p className="mb-2.5 text-xs text-ink-muted">
                Rounded-lg pair · in flow — blue commit beside a blue repair
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  className="h-[34px] rounded-lg border border-transparent bg-[var(--aomi-accent-interactive)] px-4 text-[13px] font-medium text-[var(--aomi-text-on-brand)] transition-opacity hover:opacity-90"
                >
                  Sign to authorize
                </button>
                <button
                  type="button"
                  className="h-[34px] rounded-lg border border-[var(--aomi-accent-outline)] bg-transparent px-4 text-[13px] font-medium text-[var(--aomi-accent-interactive)] transition-colors hover:bg-[var(--aomi-accent-tint)]"
                >
                  Re-grant
                </button>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Selection controls">
          {/* Selection splits by SIZE: pill-sized controls take the solid
              accent fill; card- and row-sized selection takes accent-subtle. */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2.5 text-xs text-ink-muted">
                Segmented control — sunken track, accent pill
              </p>
              <div className="inline-flex rounded-full border border-border bg-bg-subtle p-[3px]">
                <span className="rounded-full px-3.5 py-[5px] text-xs text-ink-muted">
                  By app
                </span>
                <span className="rounded-full bg-[var(--aomi-accent-interactive)] px-3.5 py-[5px] text-xs font-medium text-[var(--aomi-text-on-brand)]">
                  Itemized
                </span>
              </div>
            </div>
            <div>
              <p className="mb-2.5 text-xs text-ink-muted">
                Filter chips — same size as the segment pill
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[10px] uppercase tracking-wide text-ink-muted">
                  Subject
                </span>
                <span className="rounded-full border border-border bg-bg-subtle px-3.5 py-[5px] text-xs text-ink-muted">
                  All
                </span>
                <span className="rounded-full border border-border bg-bg-subtle px-3.5 py-[5px] text-xs text-ink-muted">
                  Models
                </span>
                <span className="rounded-full border border-transparent bg-[var(--aomi-accent-interactive)] px-3.5 py-[5px] text-xs font-medium text-[var(--aomi-text-on-brand)]">
                  On-chain
                </span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-ink-muted">
            Sizes climb one ladder: badge 10px → chip and segment 12px → button
            13px. Full reference in{" "}
            <a
              href="/inventory.html"
              className="text-[var(--aomi-accent-interactive)] underline underline-offset-2"
            >
              the component inventory
            </a>
            .
          </p>
        </Section>

        <Section title="Selected states">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2.5 text-xs text-ink-muted">
                Selected nav row — accent-subtle, not a solid bar
              </p>
              {/* Row-sized selection takes the subtle fill plus an accent
                  indicator. A solid accent at this width is a wall of colour;
                  the solid fill belongs to pill-sized controls (see above). */}
              <div className="flex flex-col gap-0.5 rounded-xl border border-border bg-surface p-1.5">
                <div className="flex items-center gap-2 rounded-lg bg-accent-subtle px-3 py-2 text-[13px] font-medium text-ink">
                  <span className="size-1.5 shrink-0 rounded-full bg-[var(--aomi-accent-interactive)]" />
                  Build
                </div>
                <div className="rounded-lg px-3 py-2 pl-[26px] text-[13px] text-ink-secondary">
                  Deployments
                </div>
                <div className="rounded-lg bg-[var(--aomi-state-hover-raised)] px-3 py-2 pl-[26px] text-[13px] text-ink">
                  Settings <span className="text-xs text-ink-muted">(hover)</span>
                </div>
              </div>
              <p className="mt-1.5 text-[11px] text-ink-muted">
                Hover on a white card uses <code>state-hover-raised</code>;
                <code> state-hover</code> is a step heavier and is tuned for rows
                already sitting on cool-100.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <p className="mb-2.5 text-xs text-ink-muted">Action pills (ink)</p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="primary" size="sm">
                    Arb bot
                  </Button>
                  <Button variant="primary" size="sm">
                    OpenAPI agent
                  </Button>
                  <Button variant="primary" size="sm">
                    Plan from idea
                    <span className="text-cool-0/70">⇧Tab</span>
                  </Button>
                </div>
              </div>
              <div>
                <p className="mb-2.5 text-xs text-ink-muted">Focused input — the ring is <code>--aomi-ring</code></p>
                <Input
                  placeholder="Ask Aomi anything…"
                  className="border-[var(--aomi-ring)] outline outline-2 outline-offset-2 outline-[var(--aomi-ring)]"
                />
              </div>
            </div>
          </div>
        </Section>

        <Section title="Cards">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Solid surface</CardTitle>
                <CardDescription>Default card, cool hairline border.</CardDescription>
              </CardHeader>
              <CardFooter>
                {/* The page-level pair: ink commit + neutral outline dismiss. */}
                <Button variant="primary" size="sm">
                  Authorize
                </Button>
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
              </CardFooter>
            </Card>

            <Card variant="tinted">
              <div className="flex gap-2">
                <Badge variant="solid">DEX</Badge>
                <Badge variant="success">Open access</Badge>
              </div>
              <CardHeader className="mt-3">
                <CardTitle>Tinted card (blue)</CardTitle>
                <CardDescription>
                  The card-tinted role uses the selected row fill.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card variant="tinted-pink">
              <div className="flex gap-2">
                <Badge variant="pop">Beta</Badge>
              </div>
              <CardHeader className="mt-3">
                <CardTitle>Pink pop card</CardTitle>
                <CardDescription>
                  Decorative pearl fill — marketing tiles, never states.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </Section>

        <Section title="Badges">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success" size="md">
              Ready
            </Badge>
            <Badge variant="pop" size="md">
              Beta
            </Badge>
            <Badge variant="eyebrow" size="md">
              Soon
            </Badge>
            <Badge variant="accent" size="md">
              Live
            </Badge>
            <Badge variant="solid" size="md">
              DEX
            </Badge>
          </div>
        </Section>

        <Section title="Chat surface">
          {/* Portal chat — empty/welcome state: centered greeting, icon
              suggestions, clean composer. Mirrors apps/portal. */}
          <div className="mx-auto flex h-[540px] w-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex flex-1 flex-col items-center justify-center px-4">
              <div className="w-full max-w-xl px-4">
                <div className="font-display text-2xl text-[var(--aomi-welcome-title)]">
                  Hello there!
                </div>
                <div className="font-display text-2xl text-[var(--aomi-welcome-subtitle)]">
                  How can I help you today?
                </div>
              </div>
              <div className="mt-5 grid w-full max-w-xl grid-cols-1 gap-2 px-1 sm:grid-cols-2">
                {SUGGESTIONS.map((s, i) => (
                  <div
                    key={s.title}
                    className="group flex w-full flex-col items-start gap-0.5 rounded-lg border border-border px-4 py-3 text-left transition-colors hover:bg-bg-subtle"
                  >
                    <span className="flex items-start gap-2 text-sm leading-tight text-ink">
                      <Ic
                        d={SUGGESTION_ICONS[i]}
                        className="mt-0.5 size-3.5 shrink-0 text-ink-subtle transition-colors group-hover:text-ink"
                      />
                      <span>{s.title}</span>
                    </span>
                    <span className="ml-[22px] text-xs leading-tight text-ink-muted">
                      {s.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto w-full max-w-xl px-3 pb-4">
              <div className="flex flex-col rounded-composer border border-border bg-[var(--aomi-chat-composer-bg)] px-1 pt-2">
                <div className="ml-3 mt-1 px-3.5 pb-2 pt-1.5 text-sm text-ink-subtle">
                  Send a message…
                </div>
                <div className="mx-1 mb-3 mt-2 flex min-h-[38px] items-center gap-1">
                  <div className="ml-1 flex min-w-0 flex-1 items-center gap-1 md:ml-2 md:gap-1">
                    <CtrlPill icon={NET_ICON} label="Ethereum" />
                    <CtrlPill icon={AUTO_ICON} label="Auto" />
                    <CtrlPill icon={APP_ICON} label="All Apps" />
                  </div>
                  <span
                    className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-full bg-primary text-[var(--aomi-text-on-brand)]"
                    aria-hidden="true"
                  >
                    <SendArrow />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Color ramps">
          <div className="flex flex-col gap-2">
            {(
              [
                ["sky", [50, 100, 200, 300, 400, 500]],
                ["pink", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]],
              ] as const
            ).map(([ramp, steps]) => (
              <div key={ramp} className="flex items-center gap-3">
                <span className="w-12 shrink-0 text-xs text-ink-muted">
                  {ramp}
                </span>
                <div className="flex flex-1 gap-1">
                  {steps.map((step) => (
                    <div
                      key={step}
                      className="h-10 flex-1 rounded-md"
                      style={{ background: `var(--aomi-${ramp}-${step})` }}
                      title={`${ramp}-${step}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </main>
  );
}
