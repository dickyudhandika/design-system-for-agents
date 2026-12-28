# Preview

`/ds4a preview` runs:

```bash
python3 <skill>/scripts/build-preview.py --project .   # writes .ds4a/preview.html
open .ds4a/preview.html                                 # macOS; xdg-open on Linux
```

Flags: `--tone NAME` and `--type TYPE` override the overlay's `tone:` / `type:`;
`--out FILE` writes elsewhere; `--library DIR` points at another library.

One self-contained HTML file, generated from the **resolved tokens** (core + tone +
overlay), so it always reflects the active tone. Inline CSS and JS; the only
network requests are Google Fonts for non-system families, with system-font
fallback offline.

Sections, in order:
1. **Overview**: tone name, version, project type, the layers it resolved from
   (`core v1 + tone <name> v1 + project overlay`), and a contrast pill (pass, or
   N warnings from the same check as `resolve.py`).
2. **Principles**: the lead line and bullets of the Overview (the overlay's
   Overview when it has one), plus core's principles line.
3. **Color**: swatches grouped by token name: Surfaces, Text, Brand, States,
   then **Palette** (extra tone colors) and **Project** (colors the overlay
   adds). Text and action colors carry a WCAG contrast badge.
4. **Typography**: one font specimen per group (titles, labels,
   paragraphs), then all 16 scale steps
   rendered at real size.
5. **Spacing**, **Radius**, **Elevation** (shadow tokens and motion tokens from
   the tone's prose tables; hover a motion row to play it).
6. **Components**: all 13 core contracts with their states (Button variants x
   default/hover/focus/disabled, Input, Field, Fieldset, Form, Select open and
   closed, RadioGroup, Card, Badge, Tabs, Modal, Table, Sidebar). Each card
   keeps only its title and demo; labels sit with the examples they describe.
   With a project type, cards are filtered by `component-matrix.md`; a "Show
   all" chip reveals the rest.
7. **Tokens**: the resolved frontmatter, collapsible.

**Props panel** (right side; `scripts/preview-props.js` and `.css`, inlined at build):
- Edits any token live: colors (picker, hex, contrast), fonts and all type steps
  (size, weight, line height, letter spacing), spacing, radius, shadows, motion,
  and every prop of the 13 components.
- Always open; there is no toggle. Areas that cannot be edited (the Overview color
  strip, Principles, Tokens) carry a "Preview only" tag.
- Click an item on the page to select it, or use the dropdown. The panel follows
  scrolling until the user starts editing. By keyboard, each group of items is one
  tab stop: arrows move inside it, Enter jumps to the item's control. Component
  cards are reached through the dropdown.
- Titles, labels and paragraphs each have their own font field, even when they
  start on the same font. Single steps have no font field, on purpose. A group
  that already mixes fonts in the overlay shows one field per font.
- The color picker is part of the panel, not the browser's popup. It stays open
  until Done, Esc, its swatch, or another picker; scrolling the page keeps it open.
- Links stay live: `{{rounded.md}}` is emitted as `var(--radius-md)`, so changing a
  step moves every component linked to it. A component's radius can be re-linked
  or set to a custom value.
- Edits are never written to disk. They persist in `localStorage` per file, with
  undo, reset per prop, and reset all. **Copy changes** exports overlay YAML (plus
  tables for shadow and motion) for the agent to apply; see SKILL.md. After a
  rebuild, applied edits equal the built values and drop out of the list. An edit
  whose underlying project value changed since is dropped too.
- Typed colors are saved as hex or rgba so contrast can be checked. `resolve.py`
  reads hex, `rgb()` and `oklch()`, and warns "not checked" for anything else. Overlay shadow
  and motion rows replace the tone's rows in `DESIGN.md`.
- Dark print: colors export under `colors.dark`; everything else is shared.
- Props the preview does not draw sit under "No visible effect here".
- The panel uses fixed styles, not tokens, so no edit can break it.
- `toCss()` in the JS mirrors `tone_vars()` in the Python; change them together.

Features:
- **Sidebar** with grouped navigation (Overview, Foundations, Components with
  each contract and a shown/total count, Reference) that highlights the section
  and component in view. Under 900px it becomes a scrolling section bar.
- **Top bar** with a breadcrumb that follows the scroll, the tone picker and
  search (`/` focuses it, `Esc` clears it). Search filters swatches, type rows,
  scale items and component cards by visible text and by token names/values.
- **Tone switcher**: every tone in `library/tones/` is resolved at build time
  and emitted as CSS variables under `[data-tone]`. "this project" is the
  project's result (tone + overlay); the other options are the raw library
  tones without the overlay, for comparison. The page chrome uses the same
  variables, so the whole page re-skins. Components are styled only through
  `--c-<component>-<key>` variables, so switching tone changes their shape,
  not just their colors. A tone that fails to resolve is skipped with a warning.
- **Motion** comes from the tone's motion tokens: hover feedback uses
  `duration.fast` + `ease.out`, glides and scrolling use `duration.smooth` +
  `ease.out`, open/close (select popup, sidebar collapse) uses `ease.in-out`.
  Only transform and opacity animate, except the sidebar collapse, whose
  contract specifies a width transition. `prefers-reduced-motion` turns all of
  it off.

Rules:
- The build writes only `.ds4a/preview.html`. Never `src/`, never `scripts/` in the project.
- Open it for the user at the end of `/ds4a init`.
- If a dev server already serves an in-framework `/design-system` route, prefer
  that URL.

Other pieces in the repo: `templates/` (`DesignSystemExplorer.tsx`,
`design-system-page.astro`, `build-tokens.ts`) and `scripts/build-preview-html.ts`
are reference implementations for projects that want an in-framework
`/design-system` route. Never copied into a project by `init`.
