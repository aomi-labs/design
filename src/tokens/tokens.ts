/**
 * Typed mirror of the design tokens defined in `tokens.css`.
 *
 * Use these when you need token values in JS/TS (charts, canvas, inline
 * styles, animation libs). For anything rendered with CSS or Tailwind,
 * prefer the CSS custom properties / Tailwind classes so runtime theming
 * keeps working.
 */

export const colors = {
  pink: {
    50: "#fff5ef",
    100: "#f4e3d9",
    200: "#f1d1c7",
    300: "#e6b7ae",
    400: "#e99887",
    500: "#e87868",
    600: "#bf554a",
    700: "#963b37",
    800: "#743435",
    900: "#522b30",
    950: "#371e23",
  },
  /** @deprecated Retired — use `sky` for accents; kept for back-compat only. */
  lilac: {
    50: "#f6f3f7",
    100: "#efe9f1",
    200: "#e3d8e6",
    300: "#d3c2d8",
    400: "#b9a3c1",
    500: "#9c83a8",
  },
  /** Cyan at 300, orbital blue at 400 and cobalt at 500. */
  sky: {
    50: "#eff5f9",
    100: "#dcebf4",
    200: "#c1dbea",
    300: "#82b5d1",
    400: "#416ca3",
    500: "#233d69",
  },
  /** Paper, ink and cobalt-tinted panels. */
  cool: {
    0: "#ffffff",
    50: "#faf6ee",
    100: "#f1ece5",
    150: "#e5ded7",
    200: "#d9d5cf",
    300: "#c6bfb8",
    400: "#bfb9ba",
    500: "#675f62",
    600: "#544b51",
    650: "#504e60",
    700: "#434353",
    750: "#343444",
    800: "#2d2d3d",
    850: "#272635",
    900: "#201f2b",
    950: "#1c171d",
  },
  neutral: {
    0: "#ffffff",
    50: "#faf6ee",
    100: "#f4e3d9",
    200: "#e9e1df",
    300: "#d5cbc8",
    400: "#a99f9c",
    500: "#7c7370",
    600: "#5b5350",
    700: "#423b39",
    800: "#2a2523",
    900: "#1c171d",
    950: "#120e13",
  },
  status: {
    success: "#176c49",
    warning: "#835000",
    danger: "#a83247",
    info: "#233d69",
  },
} as const;

export const fonts = {
  display: '"PT Serif", ui-serif, Georgia, Cambria, serif',
  sans: '"Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  /** Logo wordmark only — the "aomi" lockup, SemiBold 600. */
  wordmark: '"Source Serif 4", ui-serif, Georgia, Cambria, serif',
} as const;

export const fontSizes = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.5rem",
  "5xl": "3.25rem",
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  bold: 700,
} as const;

export const spacing = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
} as const;

export const radii = {
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.5rem",
  "2xl": "2rem",
  composer: "1.5rem",
  pill: "9999px",
} as const;

export const shadows = {
  sm: "0 1px 2px rgba(28, 23, 29, 0.04)",
  md: "0 4px 16px rgba(28, 23, 29, 0.06)",
  lg: "0 12px 40px rgba(28, 23, 29, 0.1)",
  glass: "inset 0 1px 0 rgba(255, 255, 255, 0.55)",
} as const;

export const motion = {
  duration: { fast: "120ms", base: "200ms", slow: "320ms" },
  ease: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    emphasized: "cubic-bezier(0.3, 0, 0, 1.2)",
  },
} as const;

export const tokens = {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  spacing,
  radii,
  shadows,
  motion,
} as const;

export type Tokens = typeof tokens;
