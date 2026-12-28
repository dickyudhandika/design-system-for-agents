---
version: 1
name: bnw
description: >-
  Black and white. Ink on paper in light, paper on ink in dark, one deep red for
  errors and nothing else in chroma. Hairline rules, strong control edges, system
  fonts, small radii, uppercase micro-labels. The same plate printed twice.
colors:
  background: "#FFFFFF"            # Light canvas. Paper.
  foreground: "#0A0A0A"            # Light ink. 19.8:1 on background.
  secondary: "#525252"             # Mid gray. Secondary text and subtle elements.
  muted: "#F4F4F4"                 # Subtle background. Hover, selected, inset panels.
  border: "#DEDEDE"                # Hairline separation. Never a control boundary.
  border-strong: "#8A8A8A"         # Control boundaries. 3.4:1 on background.
  muted-foreground: "#595959"      # Secondary text, placeholders. 7.0:1 on background.
  primary: "#0A0A0A"               # The action color is ink. No accent hue exists.
  primary-foreground: "#FFFFFF"    # Text on primary. 19.8:1.
  destructive: "#A31515"           # The only chroma. Errors and destructive actions. 7.9:1 with white.
  dark:
    background: "#0A0A0A"          # Dark canvas. Ink.
    foreground: "#F5F5F5"          # Dark ink. 18.2:1 on background.
    secondary: "#A3A3A3"
    muted: "#171717"
    border: "#2E2E2E"              # Hairline separation on ink.
    border-strong: "#5C5C5C"       # Control boundaries. 3.2:1 on background.
    muted-foreground: "#A3A3A3"    # 7.9:1 on background.
    primary: "#F5F5F5"             # Action color is paper in the dark print.
    primary-foreground: "#0A0A0A"  # 18.2:1.
    destructive: "#FF7A7A"         # Light red on ink. 7.8:1 with dark text.
typography:
  # ── Titles (600) ──
  title-h1:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  title-h2:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  title-h3:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  title-h4:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  title-h5:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  title-h6:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  # ── Labels (500) ──
  label-xl:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: -0.01em
  label-lg:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: -0.005em
  label-md:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  label-sm:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0
  label-xs:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  # ── Paragraphs (400) ──
  paragraph-xl:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em
  paragraph-lg:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.005em
  paragraph-md:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  paragraph-sm:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: 0
  paragraph-xs:
    fontFamily: "ui-sans-serif, -apple-system, \"SF Pro Text\", Inter, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0
rounded:
  xs: 2px     # Badges, small inline elements
  sm: 4px     # Inputs, small controls
  md: 6px     # Cards, buttons
  lg: 8px     # Modals, large surfaces
  full: 9999px  # Pills, avatars
spacing:
  xs: 4px     # Tight gaps, badge padding
  sm: 8px     # Button gap, field gap, radio gap
  md: 12px    # Input padding, fieldset gap
  lg: 16px    # Input padding, card gap, radio-card padding
  xl: 24px    # Card padding, form gap, minimum section gap
  2xl: 32px   # Section spacing
  3xl: 48px   # Page-level spacing
  4xl: 64px   # Hero spacing, major page divisions
components:
  button:
    radius: "{{rounded.md}}"
    padding-sm: "8px 12px"
    padding-md: "10px 16px"
    padding-lg: "12px 24px"
    font-size-sm: 14px
    font-size-md: 16px
    font-size-lg: 24px
    font-weight: 500
    gap: 8px
    variants: [primary, secondary, ghost]
  input:
    radius: "{{rounded.md}}"
    padding-sm: "8px 12px"
    padding-md: "12px 16px"
    padding-lg: "16px 24px"
    font-size-sm: 14px
    font-size-md: 16px
    font-size-lg: 24px
    font-weight: 400
    border: "1px solid var(--color-border-strong)"
    variants: [default, error]
  card:
    radius: "{{rounded.md}}"
    padding: 24px
    border: "1px solid var(--color-border)"
    variants: [default, elevated, flush]
  badge:
    radius: "{{rounded.full}}"
    padding: "4px 10px"
    font-size: 12px
    font-weight: 500
    gap: 4px
    variants: [default, primary, destructive]
  field:
    label-font-size: 14px
    label-font-weight: 500
    description-font-size: 14px
    description-color: muted-foreground
    error-font-size: 14px
    error-color: destructive
    gap: 8px
  fieldset:
    legend-font-size: 16px
    legend-font-weight: 500
    gap: 12px
  form:
    gap: 24px
  select:
    radius: "{{rounded.md}}"
    padding: "12px 16px"
    font-size: 16px
    font-weight: 400
    popup-radius: "{{rounded.md}}"
    popup-padding: 4px
    popup-max-height: 280px
    icon-rotation: 180deg
  radio-group:
    gap: 8px
    radio-card-padding: 16px
    radio-card-gap: 16px
    radio-card-padding-mobile: 14px
    checked-background: "color-mix(in srgb, var(--color-foreground) 6%, transparent)"
  modal:
    radius: "{{rounded.lg}}"
    padding: 24px
    width-sm: 320px
    width-md: 480px
    width-lg: 640px
    backdrop: "rgba(0, 0, 0, 0.55)"
    shadow: elevated
    header-gap: 8px
    footer-gap: 16px
    variants: [sm, md, lg]
  tabs:
    radius: "{{rounded.sm}}"
    trigger-padding: "8px 12px"
    trigger-font-size: 16px
    trigger-font-weight: 500
    indicator-height: 2px
    indicator-color: primary
    list-border: "1px solid var(--color-border)"
    variants: [underline]
  table:
    radius: "{{rounded.sm}}"
    row-padding: "12px 16px"
    header-font-size: 14px
    header-font-weight: 500
    header-color: muted-foreground
    cell-font-size: 14px
    cell-font-weight: 400
    row-border: "1px solid var(--color-border)"
    hover-background: muted
    selected-background: "color-mix(in srgb, var(--color-foreground) 6%, transparent)"
    variants: [default]
  sidebar:
    radius: "{{rounded.sm}}"
    width: 240px
    item-padding: "12px"
    item-font-size: 14px
    item-font-weight: 500
    item-gap: 8px
    section-header-padding: "8px 12px"
    section-header-font-size: 12px
    active-indicator: "2px solid var(--color-primary)"
    container-border: "1px solid var(--color-border)"
    variants: [default]
---

<!--
Tone pack: bnw — black and white, printed twice.
One plate, two prints: light is ink on paper, dark is paper on ink. Token names are
identical in both; only values invert. One deep red survives as the error signal and
nothing else carries chroma. Personality: hairline rules, strong control edges, small
radii, uppercase micro-labels, tabular numerals.
-->

## Overview

Black and white, in two prints. The same plate, once on paper and once on ink.

**Structure is the style.** No accent hue, no tinted surfaces, no gradient decoration. Hierarchy comes from scale, weight, rules, and the whitespace between them.

- **One ink, two papers.** Light is `{{colors.background}}` paper with `{{colors.foreground}}` ink. Dark inverts the same pair. Every token keeps its name; no component knows which mode it is in.
- **Chroma is a signal, not a style.** `{{colors.destructive}}` is the only color in the system, and it is only for errors and destructive actions. Live, active, and selected states are ink, not green.
- **Borders carry structure.** On paper a hairline separates. On ink a shadow disappears, so hairlines and `border-strong` do the work instead of gray fills.
- **Small radii, hard edges.** `{{rounded.xs}}`–`{{rounded.lg}}`, with pills reserved for chips and status.
- **System fonts, tight micro-labels.** No web font. Uppercase is a metadata voice, not a headline voice.

**Growing it:** change values in `.ds4a/project.md` for this project only, or run `/ds4a tone new <name>` to fork the look.

## Colors

### Two prints

| Token | Light | Dark | Role |
|---|---|---|---|
| `background` | `{{colors.background}}` | `{{colors.dark.background}}` | Canvas. |
| `foreground` | `{{colors.foreground}}` | `{{colors.dark.foreground}}` | Primary text and ink. |
| `secondary` | `{{colors.secondary}}` | `{{colors.dark.secondary}}` | Mid gray. |
| `muted` | `{{colors.muted}}` | `{{colors.dark.muted}}` | Hover, selected, inset panels. |
| `border` | `{{colors.border}}` | `{{colors.dark.border}}` | Hairline separation. |
| `border-strong` | `{{colors.border-strong}}` | `{{colors.dark.border-strong}}` | Control boundaries. |
| `muted-foreground` | `{{colors.muted-foreground}}` | `{{colors.dark.muted-foreground}}` | Secondary text, placeholders. |
| `primary` | `{{colors.primary}}` | `{{colors.dark.primary}}` | Action color. Ink in light, paper in dark. |
| `primary-foreground` | `{{colors.primary-foreground}}` | `{{colors.dark.primary-foreground}}` | Text on primary. |
| `destructive` | `{{colors.destructive}}` | `{{colors.dark.destructive}}` | The only chroma. Errors only. |

### Rules

- **Both modes define every token.** A component reads `var(--color-background)`, never a mode-specific name and never a raw hex. If a value must change between modes, it changes in the token, not in the component.
- **`primary` is ink, not a brand hue.** In light it is near-black, in dark near-white. Buttons, active filters, and focus rings use it. There is no separate accent color.
- **`border` separates; `border-strong` identifies controls.** Use the hairline for dividers and tile edges; use `border-strong` for input, select, and button boundaries so they meet the 3:1 non-text contrast requirement in both modes.
- **Selection tints are derived, never tinted.** Use `color-mix(in srgb, var(--color-foreground) 6%, transparent)` for selected and hover fills. A hardcoded gray breaks in the other print.
- **Contrast, measured:** light `foreground` 19.8:1, `muted-foreground` 7.0:1, `destructive` 7.9:1; dark 18.2:1, 7.9:1, 7.8:1. White text on light `destructive` is 7.9:1; dark text on dark `destructive` is 7.8:1.

### Switching modes

```css
:root {
  color-scheme: light;
  --color-background: #FFFFFF;
  /* …light values… */
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --color-background: #0A0A0A;
  /* …dark values… */
}
```

- **One resolved attribute, not two CSS blocks.** A short script in `<head>`, before the stylesheet, resolves the stored choice (`auto` / `light` / `dark`) plus `prefers-color-scheme` into `data-theme` on `<html>`. CSS then needs one dark block, and the first paint is correct — no flash of the wrong print.
- **`color-scheme` follows the print.** It makes native controls, scrollbars, and form widgets match instead of staying light on ink.
- **`auto` is the default.** The OS decides until the person chooses. The choice persists; `auto` keeps following the OS.
- **JS off falls back to light.** Acceptable here: the product cannot stream without JS. Do not duplicate the dark block inside a media query just for that case.
- **No third print.** Do not add a "dim" or "sepia" mode. Two is the contract.

## Typography

### Micro-labels and numerals

- **One system stack** for titles, labels, and paragraphs: `ui-sans-serif, -apple-system, "SF Pro Text", Inter, system-ui, sans-serif`. No web font.
- **Uppercase is metadata, tracked at the text layer.** Region names, counts, timestamps, and status words may be uppercased at `label-xs` with `letter-spacing: 0.06em–0.14em`. This is the one positive tracking in the system, applied to a transformed string — never baked into a type token, whose values stay negative or zero. Never uppercase a paragraph, a button label, or a title.
- **Tabular numerals for anything that moves.** Counts, page numbers, clocks, and refresh ages use `font-variant-numeric: tabular-nums` so digits do not jitter.
- **11px is the floor.** Chrome runs at 12–13px. Labels below 11px are unreadable at arm's length; use weight and tracking for hierarchy instead of shrinking.

## Elevation & Depth

### Shadow tokens

| Token | Value | Use for |
|---|---|---|
| `subtle` | `0 1px 2px rgba(10,10,10,0.06)` | Cards, default elevation on paper. |
| `elevated` | `0 4px 12px rgba(10,10,10,0.12)` | Popovers, dropdowns, modals on paper. |

### Shadow tokens — dark

| Token | Value | Use for |
|---|---|---|
| `subtle` | `0 1px 2px rgba(0,0,0,0.50)` | Cards on ink. Barely visible by design. |
| `elevated` | `0 8px 24px rgba(0,0,0,0.60)` | Overlays on ink, paired with a stronger backdrop. |

### Rules

- **On ink, a shadow is not enough.** A floating surface also gets `border-strong` or a `rgba(0,0,0,0.55)` backdrop. Never fake elevation with a lighter gray fill.
- **A surface gets a border or a shadow, not both** — except an overlay on ink, where the edge is the only signal that survives.

### Motion tokens

| Token | Value | Use for |
|---|---|---|
| `duration.fast` | 120ms | Button press, toggle, hover feedback |
| `duration.smooth` | 200ms | Page transitions, overlays, panel swaps |
| `ease.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default. Decelerating. |
| `ease.in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric transitions. |

## Shapes

### Radius approach

Small and consistent: `xs` (2px) for inline marks, `sm` (4px) for badges and small controls, `md` (6px) for buttons, inputs, tiles, and cards, `lg` (8px) for overlays. `rounded.full` is for chips and status pills only. One-pixel rules; a heavier line means focus or active state, not decoration.
