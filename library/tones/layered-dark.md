---
version: 1
name: layered-dark
description: >-
  A soft, layered app UI on a near-black canvas. Geist type at weight 500, 8px corners,
  low-alpha white hairlines, diffuse shadows with a faint top highlight, and surfaces
  that step lighter as they rise. One blue action color, lightened for text on dark.
  Dark only; there is no light variant.
colors:
  # ── Surfaces: canvas → surface → raised → overlay. Each step is one level of elevation. ──
  background: "#0A0A0C"            # Canvas. Near-black, never pure #000.
  muted: "#121215"                 # Surface level 1. Cards, sidebar, section bands.
  raised: "#1A1A1F"                # Surface level 2. Buttons, chips, inputs, table hover.
  overlay: "#222228"               # Surface level 3. Popovers, menus, modals, pressed state.
  # ── Text ──
  foreground: "#F2F2F4"            # Primary text. 15.5:1 on raised.
  secondary: "#A4A4AE"             # Secondary text and icons. 7.0:1 on raised, 6.4:1 on overlay.
  muted-foreground: "#9A9AA5"      # Placeholders, helper text, captions. 6.2:1 on raised, 5.7:1 on overlay.
  # ── Lines ──
  border: "rgba(255,255,255,0.08)" # Hairline. Separates content only. Never decorative.
  border-strong: "rgba(255,255,255,0.14)"  # Chip and button edge on a raised surface; hover edge.
  border-control: "rgba(255,255,255,0.36)" # Input and select edge only. About 3.2:1 on the canvas (WCAG 1.4.11).
  highlight: "rgba(255,255,255,0.06)"      # Top inner edge of a raised surface. Used inside shadows, never as a border.
  # ── Action (PENDING owner decision 7: accent colour) ──
  primary: "#1A5EFF"               # Solid action fill. White text 5.1:1. 3.6:1 against surfaces as a UI shape.
  primary-foreground: "#FFFFFF"    # Text on primary and destructive fills.
  accent: "#6E9BFF"                # primary lightened for text on dark: links, active labels, focus ring. 6.4:1 on raised.
  # ── Danger ──
  destructive: "#C73E3E"           # Solid danger fill. White text 5.0:1.
  destructive-text: "#FF6B6B"      # Error text and icons on dark. 6.3:1 on raised.
typography:
  # ── Titles (500) — Geist, tight tracking, never 600 or 700 ──
  title-h1:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.03em
  title-h2:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.03em
  title-h3:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.025em
  title-h4:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.02em
  title-h5:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.015em
  title-h6:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: -0.01em
  # ── Labels (500) ──
  label-xl:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: -0.015em
  label-lg:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: -0.012em
  label-md:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.01em
  label-sm:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: -0.006em
  label-xs:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  # ── Paragraphs (400) ──
  paragraph-xl:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.015em
  paragraph-lg:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.012em
  paragraph-md:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em
  paragraph-sm:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.006em
  paragraph-xs:
    fontFamily: "\"Geist\", system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  # ── Code (400) — Geist Mono ──
  code-md:
    fontFamily: "\"Geist Mono\", ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  code-sm:
    fontFamily: "\"Geist Mono\", ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
rounded:
  xs: 8px     # Badges, chips
  sm: 8px     # Inputs, selects, tabs, table frame
  md: 8px     # Buttons, cards
  lg: 8px     # Modals, large surfaces
  full: 9999px  # Avatars and one round icon button only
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
    background: raised
    border: "1px solid var(--color-border-strong)"
    shadow: raised
    variants: [primary, secondary, ghost]
  input:
    radius: "{{rounded.sm}}"
    padding-sm: "8px 12px"
    padding-md: "12px 16px"
    padding-lg: "16px 24px"
    font-size-sm: 14px
    font-size-md: 16px
    font-size-lg: 24px
    font-weight: 400
    background: raised
    border: "1px solid var(--color-border-control)"
    variants: [default, error]
  card:
    radius: "{{rounded.md}}"
    padding: 24px
    background: muted
    border: "1px solid var(--color-border)"
    shadow: subtle
    media-inset: 8px
    media-radius: "{{rounded.sm}}"
    footer-divider: "1px solid var(--color-border)"
    variants: [default, elevated, flush]
  badge:
    radius: "{{rounded.xs}}"
    padding: "4px 8px"
    font-size: 12px
    font-weight: 500
    gap: 4px
    background: raised
    border: "1px solid var(--color-border)"
    variants: [default, primary, destructive]
  chip:
    radius: "{{rounded.xs}}"
    padding: "6px 10px"
    font-size: 14px
    font-weight: 500
    gap: 6px
    background: raised
    border: "1px solid var(--color-border-strong)"
  avatar:
    radius: "{{rounded.full}}"
    size: 32px
  field:
    label-font-size: 14px
    label-font-weight: 500
    description-font-size: 14px
    description-color: muted-foreground
    error-font-size: 14px
    error-color: destructive-text
    gap: 8px
  fieldset:
    legend-font-size: 16px
    legend-font-weight: 500
    gap: 12px
  form:
    gap: 24px
  select:
    radius: "{{rounded.sm}}"
    padding: "12px 16px"
    font-size: 16px
    font-weight: 400
    popup-radius: "{{rounded.sm}}"
    popup-padding: 4px
    popup-max-height: 280px
    icon-rotation: 180deg
  radio-group:
    gap: 8px
    radio-card-padding: 16px
    radio-card-gap: 16px
    radio-card-padding-mobile: 14px
    checked-background: "rgba(110,155,255,0.10)"
  modal:
    radius: "{{rounded.lg}}"
    padding: 24px
    width-sm: 320px
    width-md: 480px
    width-lg: 640px
    backdrop: "rgba(0, 0, 0, 0.6)"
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
    indicator-color: accent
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
    hover-background: raised
    selected-background: "rgba(110,155,255,0.10)"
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
    active-indicator: "2px solid var(--color-accent)"
    container-border: "1px solid var(--color-border)"
    variants: [default]
---

<!--
Tone pack: layered-dark. Forked from `neutral` on 2026-11-23 for one project.
 Mood from a soft, layered
light app UI, translated to dark; colours are not copied from it. Accent (primary / accent)
and icon set are PENDING owner decisions 7 and 8.
-->

## Overview

Layered dark. A soft app UI on a near-black canvas: surfaces step lighter as they rise, edges are low-alpha white hairlines, and elevation reads as a lighter surface plus a faint top highlight rather than a black shadow alone.

- **Layered, not flat.** Four surface steps: canvas `{{colors.background}}`, surface `{{colors.muted}}` (cards, sidebar), raised `{{colors.raised}}` (buttons, chips, inputs), overlay `{{colors.overlay}}` (popovers, modals). Each step up is one level of elevation.
- **Hairlines.** 1px borders at 8% white (`{{colors.border}}`). Dashed hairlines for section dividers. Inputs use the stronger `{{colors.border-control}}` edge because a control boundary must hold 3:1.
- **8px everywhere.** Buttons, inputs, chips, badges, cards and modals share one radius. Circles are for avatars and a single round icon button.
- **Geist, weight 500.** Geist for titles, labels and body; Geist Mono for code. No serif. Titles, labels and buttons are weight 500; paragraphs 400. No bold (700) and no semibold (600).
- **One action color.** `{{colors.primary}}` is the solid fill with white text. `{{colors.accent}}` is the same blue lightened so it holds AA as text and as a focus ring on dark. `{{colors.destructive}}` fills danger actions; `{{colors.destructive-text}}` is its text form. Pending owner decision 7.
- **Cards lead with content.** An inset media area, the body, then a hairline divider before the footer row.
- **Buttons are bordered chips** on a raised surface with a top highlight. One solid primary action per section.
- **Dark only.** There is no light theme and no toggle. Set `color-scheme: dark`.

## Elevation & Depth

On a dark canvas a black shadow alone barely shows. Elevation comes from three signals together: a lighter surface, a faint white top highlight (inset, at most 8% white), and a soft diffuse shadow underneath.

### Shadow tokens

| Token | Value | Use for |
|---|---|---|
| `subtle` | `0 1px 2px rgba(0,0,0,0.40), 0 8px 24px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.05)` | Cards, default elevation on surface `{{colors.muted}}`. |
| `raised` | `0 1px 2px rgba(0,0,0,0.50), 0 2px 8px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.06)` | Buttons, chips, inputs on surface `{{colors.raised}}`. |
| `elevated` | `0 2px 6px rgba(0,0,0,0.40), 0 16px 48px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)` | Popovers, dropdowns, modals on surface `{{colors.overlay}}`. |

Rules for dark (these replace the light-canvas "max 8% opacity" rule):

- Black shadow layers may reach 55% alpha; the layer count and blur, not a low alpha, keep them soft.
- The inset top highlight never exceeds 8% white and is never a border.
- Shadows are for elevation only. Every shadowed element also sits on a lighter surface than what is beneath it.
- No coloured glows.

### Motion tokens

| Token | Value | Use for |
|---|---|---|
| `duration.fast` | 150ms | Button press, toggle, hover feedback |
| `duration.smooth` | 300ms | Page transitions, modals, dropdowns |
| `ease.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default. Feels natural, decelerating. |
| `ease.in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric transitions. |

## Shapes

### Radius approach

One radius: 8px on buttons, inputs, selects, chips, badges, cards, tabs, tables and modals. Media inset in a card uses the same 8px. `rounded.full` is for avatars and a single round icon button per surface; nothing else is a circle except radio indicators.

## Colors

### Surface levels

| Level | Token | Value | Purpose |
|---|---|---|---|
| 0 | `background` | `{{colors.background}}` | Canvas |
| 1 | `muted` | `{{colors.muted}}` | Cards, sidebar, section bands |
| 2 | `raised` | `{{colors.raised}}` | Buttons, chips, inputs, hover rows |
| 3 | `overlay` | `{{colors.overlay}}` | Popovers, menus, modals, pressed state |

### Tone rules

- Text on every surface level passes 4.5:1: `foreground` 15.5:1 or better, `secondary` 6.4:1 or better, `muted-foreground` 5.7:1 or better, `accent` 5.9:1 or better, `destructive-text` 5.7:1 or better.
- `primary` is a fill, not text: it is 3.6:1 on the surfaces. Use `accent` for blue text, links, the active tab and the focus ring (`outline: 2px solid color.accent`).
- White text goes only on `primary` and `destructive` fills.
- Never pure black or pure white as a surface.

## Do's and Don'ts

### Tone: layered-dark

These override the light-canvas defaults in the core rules above where they conflict.

- ✅ **Do** step surfaces lighter as elements rise: canvas, surface, raised, overlay.
- ✅ **Do** put a hairline border and the `subtle` shadow on a card together; on a dark canvas the border defines the edge and the shadow plus highlight lift it. This replaces the core "border OR shadow" rule.
- ✅ **Do** give cards `{{colors.muted}}` as background, not the canvas.
- ✅ **Do** use `accent`, not `primary`, for blue text and focus rings.
- ✅ **Do** use a dashed hairline for section dividers and a solid hairline before a card footer.
- ✅ **Do** keep emphasis at `medium` (500).
- ❌ **Don't** use bold (700) or semibold (600).
- ❌ **Don't** use a serif.
- ❌ **Don't** add rounded values other than 8px and `full`; `full` only for avatars and one round icon button.
- ❌ **Don't** use pure black or pure white as a surface.
- ❌ **Don't** use a black shadow with no lighter surface and highlight; it vanishes on dark.
- ❌ **Don't** write `primary` text on a dark surface; it fails AA.
- ❌ **Don't** add a light theme or a theme toggle.
