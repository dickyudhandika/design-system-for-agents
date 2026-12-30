# Phone type
> Two type variations, computer and phone, with the HTML level unchanged.

*Rev 2026-12-30. Tasks: BACKEND4, UI3, BACKEND6, UI4.*

**Status:** done

---

## 1. What it is

A typography step can use a smaller step on a phone while keeping its HTML
level: `title-h1` stays `h1` in markup and uses the computer size above the
breakpoint and the phone size below it.

## 2. How it works

- **Frontmatter.** A typography step in a tone or overlay takes `phone: <step>`.
  `phone: same` or the step's own name turns it off. The phone version takes
  `fontSize`, `lineHeight` and `letterSpacing` from the named step; font family
  and weight stay from the step itself. One hop only: the target's own `phone`
  is ignored.
- **Default.** Titles step down two steps (`title-h5` one): `title-h1` →
  `title-h3`, `title-h2` → `title-h4`, `title-h3` → `title-h5`, `title-h4` →
  `title-h6`, `title-h5` → `title-h6`, `title-h6` same. Labels and paragraphs
  step down one each, the smallest stays: `label-xl` → `label-lg` →
  `label-md` → `label-sm` → `label-xs`, and `paragraph-xl` → `paragraph-lg` →
  `paragraph-md` → `paragraph-sm` → `paragraph-xs`. A default is skipped (the
  step stays the same) when the target step does not exist, the target is not
  smaller, or the target is under the readable limit: 16px for `paragraph-xl`,
  `paragraph-lg` and `paragraph-md`, 14px for every other step (px, rem and em
  compare at 1rem = 1em = 16px). The limit applies whenever the target size is
  known, even if the computer size cannot be compared. When the computer size
  cannot be compared (`clamp()`, `calc()`), titles keep the default if the
  target is at or above the limit or its size is unknown; labels and paragraphs
  stay the same. Skipping a default gives no warning. Precedence is project over
  tone over default.
- **Breakpoint.** Top-level `phone-below` sets the width, default `48rem`.
- **Resolve.** The resolved frontmatter shows `phone` on steps that change and
  `phone-below`. `{{typography.<step>.phone}}` resolves for every step (its own
  name when unchanged) and `{{phone-below}}` resolves too. An explicit `phone`
  always wins, even under a limit. An unknown phone step falls back to same with
  a warning; a phone size larger than the computer size warns as well; an
  explicit phone size under the readable limit prints one readability warning.
- **Apply.** Both outputs append `@media (width < <phone-below>) { :root { ... } }`
  after the main block, overriding only the size, line-height and tracking
  variables that change (a metric the target omits uses its default, such as
  `normal`). Defaults change several title, label and paragraph steps, so the
  block carries more overrides. In Tailwind output this sits outside `@theme`;
  `--check` verifies these values separately from the computer values, checks
  the breakpoint, and keeps checking text after the block and any further
  `@media` blocks.
- **Preview.** Every step shows a Computer and a Phone sample in the two-sample
  row markup, with the step name and values each uses; when they are equal the
  Phone line names the step itself and shows the same values. The phone sample
  uses the target's size, line height and tracking through its CSS variables and
  inherits the step's weight and family, so panel edits update it. Its printed
  line is marked `data-live-phone="typography.<step>"` and the Props panel
  repaints it when the step, its weight or its phone step changes. Type samples
  wrap at every width and size instead of truncating, and section headings wrap,
  so `title-h3` at 80px causes no sideways scroll on a narrow screen.
- **Props panel.** Typography → Text style has **On a phone**: "Same size", or a
  step of the same category that is not larger. Rows always carry both samples;
  the panel updates the Phone step name, values and sample in place. A phone size
  under the readable limit shows a hint and is not blocked, also for "Same size".
  The Phone group has **Phone width** (`phone-below`): a px, rem or em length above
  zero. Copy changes writes `phone: <step>`, or `phone: same` for one size, and
  `phone-below` as a top-level key. When a size edit would move a default phone
  step on the next build, it also writes the step the panel shows.
- **Rules.** The size scale in `DESIGN.md` has a Phone step column, and the
  Typography rules state the default steps, the two readable limits, and that the
  heading level never changes.
- **Secondary hover.** The preview's Secondary button hover mixes `muted` with
  about 8% `foreground` instead of using `border`, so it darkens light tones
  and lightens dark ones and keeps text at 4.5:1.

## 3. Surfaces

| Surface | Lane | Notes |
|---|---|---|
| `scripts/resolve.py` | BACKEND | Defaults, resolution, placeholders, warnings |
| `scripts/apply.py` | BACKEND | Phone media block and `--check` |
| `scripts/blend.py` | BACKEND | Keeps `phone-below` and step `phone` when adopting a `DESIGN.md` |
| `scripts/build-preview.py` | BACKEND | Typography section, model data, hover CSS |
| `library/core.md` | UI | Typography rule, Phone step column, pre-flight line, Secondary hover rule |
| `scripts/preview-props.js` | UI | Phone controls and hint, live repaint; `phoneMin()` and `defaultPhone()` mirror `resolve.py` |

## 4. Decisions

- **One shared default** — `DEFAULT_PHONE`, `DEFAULT_PHONE_BELOW` and the readable
  limits live in `resolve.py` and are imported by apply and the preview.
- **Phone is metadata on the step** — no new type tokens or HTML variants are
  created; the phone version reuses another step's metrics.
- **Every step ships with both samples** — rows always use the two-sample
  markup; the panel only updates the Phone line and sample in place.
