---
version: 1
name: terminal
description: >-
  Black terminal. Off-white mono on pure black first, a paper print second, one red
  for failures and nothing else in chroma. Zero radius, 1px rules, dashed lines for
  absence, corner ticks for frames, bracketed status words. Simple, not a costume.
colors:
  background: "#FFFFFF"            # Paper print canvas.
  foreground: "#000000"            # Paper ink. 21:1 on background.
  secondary: "#5C5C5C"             # Mid gray. Subtle elements. 6.7:1 on background.
  muted: "#F2F2F2"                 # Inset panels, hover, selected.
  border: "#D4D4D4"                # Hairline rule. Separation only, never a control edge.
  border-strong: "#767676"         # Control edge. 4.5:1 on background, 4.1:1 on muted.
  muted-foreground: "#4D4D4D"      # Secondary text, placeholders. 8.5:1 on background, 7.5:1 on muted.
  primary: "#000000"               # The action color is ink. No accent hue.
  primary-foreground: "#FFFFFF"    # 21:1 on primary.
  destructive: "#A31515"           # The only chroma. Failures only. 7.9:1 with white.
  dark:
    background: "#000000"          # The primary print. Pure black.
    foreground: "#E8E8E8"          # Off-white, not #FFF, to stop halation. 17.1:1.
    secondary: "#9A9A9A"           # 7.5:1 on background.
    muted: "#0F0F0F"               # Barely lifted. Inset panels, hover.
    border: "#262626"              # Hairline rule on black.
    border-strong: "#6B6B6B"       # Control edge. 3.9:1 on background, 3.6:1 on muted.
    muted-foreground: "#A0A0A0"    # 8.0:1 on background, 7.3:1 on muted.
    primary: "#E8E8E8"             # Action color is off-white on black.
    primary-foreground: "#000000"  # 17.1:1.
    destructive: "#FF6B6B"         # Red on black. 7.6:1, and 7.6:1 with black text.
typography:
  # ── Titles (600) ──
  title-h1:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0
  title-h2:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0
  title-h3:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  title-h4:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0
  title-h5:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  title-h6:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  # ── Labels (500) ──
  label-xl:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  label-lg:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  label-md:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0
  label-sm:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  label-xs:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  # ── Paragraphs (400) ──
  paragraph-xl:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  paragraph-lg:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  paragraph-md:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  paragraph-sm:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  paragraph-xs:
    fontFamily: "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, Consolas, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
rounded:
  xs: 0px     # Every corner is square.
  sm: 0px
  md: 0px
  lg: 0px
  full: 0px   # No pills, no round dots. Status is a word in brackets.
spacing:
  xs: 4px     # Tight gaps, badge padding
  sm: 8px     # Button gap, field gap, grid gap
  md: 12px    # Input padding, outer padding
  lg: 16px    # Header padding, card gap
  xl: 24px    # Card padding, form gap
  2xl: 32px   # Section spacing
  3xl: 48px   # Page-level spacing
  4xl: 64px   # Major page divisions
components:
  button:
    radius: "{{rounded.md}}"
    padding-sm: "4px 10px"
    padding-md: "8px 14px"
    padding-lg: "12px 20px"
    font-size-sm: 12px
    font-size-md: 14px
    font-size-lg: 16px
    font-weight: 500
    gap: 8px
    variants: [primary, secondary, ghost]
  input:
    radius: "{{rounded.sm}}"
    padding-sm: "4px 10px"
    padding-md: "8px 12px"
    padding-lg: "12px 16px"
    font-size-sm: 12px
    font-size-md: 14px
    font-size-lg: 16px
    font-weight: 400
    border: "1px solid var(--color-border-strong)"
    variants: [default, error]
  card:
    radius: "{{rounded.md}}"
    padding: 16px
    border: "1px solid var(--color-border)"
    variants: [default, elevated, flush]
  badge:
    radius: "{{rounded.xs}}"
    padding: "2px 6px"
    font-size: 12px
    font-weight: 500
    gap: 4px
    variants: [default, primary, destructive]
  field:
    label-font-size: 12px
    label-font-weight: 500
    description-font-size: 12px
    description-color: muted-foreground
    error-font-size: 12px
    error-color: destructive
    gap: 8px
  fieldset:
    legend-font-size: 14px
    legend-font-weight: 500
    gap: 12px
  form:
    gap: 24px
  select:
    radius: "{{rounded.sm}}"
    padding: "8px 12px"
    font-size: 14px
    font-weight: 400
    popup-radius: "{{rounded.sm}}"
    popup-padding: 0
    popup-max-height: 280px
    icon-rotation: 180deg
  radio-group:
    gap: 8px
    radio-card-padding: 12px
    radio-card-gap: 12px
    radio-card-padding-mobile: 12px
    checked-background: "color-mix(in srgb, var(--color-foreground) 8%, transparent)"
  modal:
    radius: "{{rounded.lg}}"
    padding: 16px
    width-sm: 320px
    width-md: 480px
    width-lg: 640px
    backdrop: "rgba(0, 0, 0, 0.8)"
    shadow: elevated
    header-gap: 8px
    footer-gap: 16px
    variants: [sm, md, lg]
  tabs:
    radius: "{{rounded.sm}}"
    trigger-padding: "6px 12px"
    trigger-font-size: 13px
    trigger-font-weight: 500
    indicator-height: 1px
    indicator-color: primary
    list-border: "1px solid var(--color-border)"
    variants: [underline]
  table:
    radius: "{{rounded.sm}}"
    row-padding: "8px 12px"
    header-font-size: 12px
    header-font-weight: 500
    header-color: muted-foreground
    cell-font-size: 13px
    cell-font-weight: 400
    row-border: "1px dashed var(--color-border)"
    hover-background: muted
    selected-background: "color-mix(in srgb, var(--color-foreground) 8%, transparent)"
    variants: [default]
  sidebar:
    radius: "{{rounded.sm}}"
    width: 240px
    item-padding: "8px 12px"
    item-font-size: 13px
    item-font-weight: 500
    item-gap: 8px
    section-header-padding: "8px 12px"
    section-header-font-size: 12px
    active-indicator: "1px solid var(--color-primary)"
    container-border: "1px solid var(--color-border)"
    variants: [default]
---

<!--
Tone pack: terminal — forked 2026-11-30 from the bnw look at the
owner's request: "black simple, border style like hacking vibes". Black is the
primary print, monochrome stays, every corner is square, everything is mono.
-->

## Overview

A black terminal. Off-white mono on pure black, printed a second time on paper.

**Structure is the style.** No accent hue, no tinted surfaces, no glow. Hierarchy comes from weight, case, 1px rules, and the space between them.

- **Black first.** The dark print is the primary one: `#000000` with `#E8E8E8` text. The paper print exists and follows the same rules; it is not the default.
- **Chroma is a signal, not a style.** Red is the only color, and only for real failures. Live, active, and selected are ink, never green. No phosphor, no matrix palette.
- **Borders are the whole look.** 1px solid hairlines frame, 1px solid `border-strong` marks controls, 1px dashed marks absence, and corner ticks mark a frame without drawing all of it.
- **Square.** Radius is `0` everywhere. Chips, badges, buttons, inputs, tiles, overlays.
- **One mono family.** Everything is set in the system mono stack. No web font, no sans fallback for body text.
- **Simple, not a costume.** No scanlines, no CRT curvature, no glow, no fake typing, no rain. One idiom per element at most.

**Growing it:** change values in `.ds4a/project.md` for this project only, or run `/ds4a tone new <name>` to fork the look.

## Colors

### Two prints

| Token | Paper | Black | Role |
|---|---|---|---|
| `background` | `#FFFFFF` | `#000000` | Canvas. |
| `foreground` | `#000000` | `#E8E8E8` | Primary text and ink. |
| `secondary` | `#5C5C5C` | `#9A9A9A` | Mid gray. |
| `muted` | `#F2F2F2` | `#0F0F0F` | Inset panels, hover, selected. |
| `border` | `#D4D4D4` | `#262626` | Hairline rule. |
| `border-strong` | `#767676` | `#6B6B6B` | Control edge. |
| `muted-foreground` | `#4D4D4D` | `#A0A0A0` | Secondary text, placeholders. |
| `primary` | `#000000` | `#E8E8E8` | Action color. Ink on paper, off-white on black. |
| `primary-foreground` | `#FFFFFF` | `#000000` | Text on primary. |
| `destructive` | `#A31515` | `#FF6B6B` | The only chroma. Failures only. |

### Rules

- **Both prints define every token.** A component reads `var(--color-background)`, never a print-specific name or a raw hex.
- **Off-white, not white, on black.** `#E8E8E8` keeps mono strokes from blooming on a pure black canvas. Never set `#FFFFFF` text on `#000000`.
- **`primary` is ink.** Buttons, active filters, the selected chip, and focus rings use it. There is no accent.
- **`border` separates; `border-strong` identifies controls.** Hairlines on tiles and dividers; `border-strong` on buttons, inputs, selects, and chips so they clear 3:1 in both prints.
- **Selection is inversion or a derived tint.** Selected = `primary` fill with `primary-foreground` text. Hover = `color-mix(in srgb, var(--color-foreground) 8%, transparent)`. Never a hardcoded gray.
- **Contrast, measured:** black print `foreground` 17.1:1, `muted-foreground` 8.0:1 (7.3:1 on `muted`), `border-strong` 3.9:1, `destructive` 7.6:1. Paper print 21:1, 8.5:1 (7.5:1 on `muted`), 4.5:1, 7.9:1.

### Switching prints

```css
:root {
  color-scheme: light;
  --color-background: #FFFFFF;
  /* …paper values… */
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --color-background: #000000;
  /* …black values… */
}
```

- **One resolved attribute.** A short script in `<head>`, before the stylesheet, resolves the stored choice plus `prefers-color-scheme` into `data-theme` on `<html>`. No flash of the wrong print.
- **Black is the default.** With no stored choice the print is `dark`. `auto` (follow the OS) and `light` are choices the person makes.
- **`color-scheme` follows the print** so native controls and scrollbars match.
- **No third print.** No green, amber, or "dim" mode.

## Typography

### One mono family

- **The stack:** `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace`, for titles, labels, and paragraphs alike. Every glyph has the same width, so counts, timestamps, and columns line up without extra work.
- **Tracking is zero in the tokens.** Mono is already wide; negative tracking crowds it.
- **Uppercase is metadata, tracked at the text layer.** Status words, region names, counts, and section labels may be uppercased at `label-xs` with `letter-spacing: 0.08em–0.12em`. Never uppercase a paragraph or a title.
- **Tabular numerals anyway.** Set `font-variant-numeric: tabular-nums` on anything that changes, for fonts in the stack that are not strictly monospaced in every weight.
- **11px is the floor.** Chrome runs at 12–13px. Use weight, case, and brackets for hierarchy, not smaller text.
- **Sizes are smaller than a sans scale.** Mono reads larger at the same size; the title scale tops out at 40px.

### Terminal idioms

Use at most one per element. They are text, not decoration.

- **Bracketed status words:** `[LIVE]`, `[OFFLINE]`, `[ERR]`, `[LOADING]`. The brackets are part of the label, in the same color as the word.
- **Prompt prefix:** the product title may start with `> ` in `muted-foreground`, e.g. `> dashboard`.
- **Block cursor:** an optional `▌` after the title or a busy label, blinking with `steps(1)` at 1s, only inside `@media (prefers-reduced-motion: no-preference)`. Static otherwise.
- **Separators as characters:** `·` or `/` between inline metadata, `—` for empty values. No pipes as decoration.

## Elevation & Depth

### Shadow tokens

| Token | Value | Use for |
|---|---|---|
| `subtle` | `none` | Cards and tiles. A hairline does the work. |
| `elevated` | `0 0 0 1px var(--color-border-strong)` | Popovers, dropdowns, modals: a hard outer rule, not a blur. |

### Rules

- **No blur, no glow, no drop shadow.** Elevation is a stronger edge plus an opaque surface. On black a soft shadow is invisible anyway.
- **A floating surface is opaque.** `background`, not a translucent fill and not `backdrop-filter`. Overlays sit on a `rgba(0,0,0,0.8)` backdrop.

### Motion tokens

| Token | Value | Use for |
|---|---|---|
| `duration.fast` | 80ms | Press, toggle, hover feedback |
| `duration.smooth` | 160ms | Overlays, panel swaps |
| `ease.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default. Decelerating. |
| `ease.in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric transitions. |
| `ease.step` | `steps(1)` | The block cursor only. |

### Motion rules

- **Fast and flat.** Feedback is a color inversion, not movement. Nothing slides, scales, or bounces in chrome.
- **Every loop sits behind `prefers-reduced-motion: no-preference`.** The cursor blink and any pulse stop otherwise.

## Shapes

### Radius approach

Zero. Every token in the radius scale is `0px`, including `full`. There are no pills and no round dots: status is a bracketed word, and a selected chip is an inverted rectangle.

### Border styles

The border is the visual identity. Four kinds, each with one job:

| Style | CSS | Job |
|---|---|---|
| Hairline | `1px solid var(--color-border)` | Frames tiles, cards, the header's bottom edge, dividers. |
| Control edge | `1px solid var(--color-border-strong)` | Buttons, inputs, selects, chips. Always visible, not only on hover. |
| Absence | `1px dashed var(--color-border-strong)` | Offline or empty states, placeholders, drop zones. Dashed means "nothing here". |
| Active | `1px solid var(--color-primary)` | Focus, the selected item, the tile in solo mode. |

**Corner ticks** mark a frame without a full box. Use them on a hero surface or an empty state, never on every tile:

```css
.ticked {
  --tick: 8px;
  background:
    linear-gradient(var(--color-border-strong) 0 0) top left / var(--tick) 1px,
    linear-gradient(var(--color-border-strong) 0 0) top left / 1px var(--tick),
    linear-gradient(var(--color-border-strong) 0 0) top right / var(--tick) 1px,
    linear-gradient(var(--color-border-strong) 0 0) top right / 1px var(--tick),
    linear-gradient(var(--color-border-strong) 0 0) bottom left / var(--tick) 1px,
    linear-gradient(var(--color-border-strong) 0 0) bottom left / 1px var(--tick),
    linear-gradient(var(--color-border-strong) 0 0) bottom right / var(--tick) 1px,
    linear-gradient(var(--color-border-strong) 0 0) bottom right / 1px var(--tick);
  background-repeat: no-repeat;
}
```

- **Lines are always 1px.** A heavier line is not emphasis here; use `primary` color or inversion instead.
- **Never double a rule.** Adjacent framed items share one border (`gap` with hairlines, or collapse with negative margins), so a grid reads as one ruled sheet.

## Do's and Don'ts

### Tone: terminal

- ✅ **Do** focus with `outline: 1px solid var(--color-primary); outline-offset: 2px`. On chips and toggles, the pressed state also inverts (`primary` fill, `primary-foreground` text).
- ✅ **Do** give ghost buttons a persistent `border-strong` edge. A borderless mono label reads as plain text.
- ❌ **Don't** add green, amber, or any "hacker" hue. The look comes from type and rules.
- ❌ **Don't** add scanlines, CRT glow, text-shadow, typing animations, or noise overlays.
- ❌ **Don't** round anything, including status indicators and avatars.
- ❌ **Don't** use `backdrop-filter` or translucent chrome; surfaces are opaque.
