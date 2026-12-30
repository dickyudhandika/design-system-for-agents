# Contract requests — UI ↔ BACKEND

UI needs something only BACKEND owns: a field, endpoint, table, error code, or a fix in BACKEND files. Add one line here, keep the UI task moving with a fixture or mock, and let BACKEND clear open requests before starting its next task.

Format:

```md
- [ ] <what is needed> — requested by <UI task ID> · YYYY-MM-DD · where used
```

When BACKEND ships it, tick the box and add the endpoint/field/commit. Never use this file for UI work — queue a `UI` task in [`TASKS.md`](../TASKS.md) instead.

## Open

- [ ] The preview's `ds-model` carries each step's default phone step rule and readable limit (or a test keeps `phoneMin()` and `defaultPhone()` in `scripts/preview-props.js` equal to `phone_min_px()` and `default_phone_target()`) — requested by UI4 · 2026-12-30 · Props panel hint and Copy changes

## Done

- [x] `scripts/blend.py` keeps `phone-below` (and step `phone`) from an adopted `DESIGN.md` — requested by UI3 · 2026-12-30 · `/ds4a init --adopt` · shipped in `85460c3`
- [x] Tests: the size scale in `DESIGN.md` prints each step's phone step, and the Secondary hover rule in `library/core.md` has the same mix as `.btn-secondary:hover` in `scripts/build-preview.py` — requested by UI3 · 2026-12-30 · `library/core.md` · shipped in `85460c3`
