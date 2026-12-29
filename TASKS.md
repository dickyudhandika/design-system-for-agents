# TASKS — ds4a

Execution queue. Rules: [`AGENTS.md`](AGENTS.md). Specs: [`docs/`](docs/README.md).
**Newest first:** add each new task at the top of **Now**; move completed rows immediately to the [task-history archive](docs/9-archive/tasks/README.md). Take the first `[ ]` task, top to bottom, whose **Needs** are all `[x]` in an archive; rows under **Parked** don't count. `Needs` ranges are inclusive.

> **Every task starts in a fresh agent. Never build one in the main thread.**
> - **T3 Code** (you can reach a `delegate_task` tool, whichever agent you are): start it with `delegate_task`, not your own sub-agents. It can be hidden; Rule 7 says how to find it.
> - **Any other tool:** use its sub-agent feature, with the role's own sub-agent file.
>
> Use the agent and model in the lane's [`SETUP.md`](SETUP.md) row, and a new agent for each task. The main thread only picks the task, sends the brief, runs the review, and updates this file (Rules 1 and 7 in [`AGENTS.md`](AGENTS.md)). A tiny wording or visual change asked for in chat needs no row; the main thread makes it directly.

**Size limit:** after every write, if this file exceeds **24 KB or 250 lines**, move the oldest eligible **Recent activity** entries to the archive until it is below both limits. Never archive open, in-progress, blocked, or parked rows to satisfy the limit. The full archiving rules are in [`docs/9-archive/tasks/README.md`](docs/9-archive/tasks/README.md).

**Now** names the one milestone the work serves and its **Aim**: one sentence the owner can answer yes or no on its date. The rows under it are the work that reaches it; there are no phases. Only the [`change-direction`](.claude/skills/change-direction/SKILL.md) skill changes the milestone or the aim (Rules 5 and 8). The stages a milestone comes from are the **Roadmap** in [`docs/0-strategy.md`](docs/0-strategy.md).

`[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked

**Review:** a task that changes code is `[x]` only after a fresh review passes (Rule 9). It stays `[~]` while review runs.

**Lanes:** `UI` (frontier model) · `BACKEND` (cheap model) · any extra role · `OWNER` = human. Which agent and model run each one: [`SETUP.md`](SETUP.md). A lane not listed there is set up first (Rule 0).

**Queue source:** none yet. Seeded by the retrofit (`ADOPTION.md` step 4); the next plan in `docs/2-plans/` becomes the source.

Row format:

```
- [ ] **<ID>** · <LANE> · <what to do> · Needs: <IDs or —> · Done when: <observable check>
```

IDs are `<LANE><n>`, one counter per lane: `UI3`, `BACKEND12`, `OWNER2`, `CAPTION1`.

---

## Now

**Milestone:** —
**Aim:** —

- [ ] **UI1** · UI · Baseline feature docs: one doc per shipped feature (`init`/detect, resolve → `DESIGN.md`, preview, specimens, `diff`, `apply`, blend/adopt, tones) in `docs/3-features/<feature>/`, each `**Status:** built`, with one catalog entry each in `docs/3-features.md`. Source: the code, `SKILL.md`, `references/`, `README.md`, `VISION.md`. · Needs: — · Done when: every feature listed has a doc and a catalog line, and each doc's commands and file paths match the code.
- [ ] **BACKEND1** · BACKEND · Baseline: tests, `resolve` and `build-preview` run exactly as written under "Common commands" in `AGENTS.md`; fix the doc where they don't. · Needs: — · Done when: `python3 -m unittest discover -s tests -v` passes, `resolve.py --tone neutral --stdout` exits 0, and `build-preview.py` writes a preview into a scratch project dir, all with the documented commands.
- [ ] **OWNER2** · OWNER · Set the kill criterion in `docs/0-strategy.md` §4: how many projects without a promotion in `library/usage.md` means the "grows" bet failed. · Needs: — · Done when: the TBD in §4 is replaced with a number and how it will be checked.
- [ ] **OWNER1** · OWNER · Finish adoption: set the **Milestone** and **Aim** above with the `change-direction` skill, walk the end checklist in `ADOPTION.md`, then delete `ADOPTION.md`. · Needs: — · Done when: the **Now** block has a Milestone and a yes-or-no Aim with its date, every box in the `ADOPTION.md` checklist is true, and `ADOPTION.md` is deleted.

## Parked — not blocking

_none_

## Recent activity

- 2026-12-28 SETUP OWNER: Retrofitted the lockedin project structure (template 1.2.0) onto ds4a 2.3.0; structure in `5ef01ba`.
- 2026-12-28 SETUP OWNER: Setup interview (Rule 0) confirmed by Dicky: UI Claude Code `claude-opus-5-6`, BACKEND OpenCode `ollama-cloud/deepseek-v4.1-flash:1214`, REVIEW `claude-sonnet-5-6`, BACKUP `glm-5.3-flash`, ESCALATE `claude-opus-5-6` xhigh; see `SETUP.md`. `tests/**` owned by BACKEND, not shared.
- 2026-12-28 SETUP OWNER: Strategy, Roadmap and glossary filled from `README.md` and `VISION.md`; Milestone left `—` until `change-direction` runs (`OWNER1`). Unmerged backup commit `e1a887c` judged superseded by later preview work: no row.

## History

Completed tasks and older activity: [`docs/9-archive/tasks/`](docs/9-archive/tasks/README.md).
