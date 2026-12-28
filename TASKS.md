# TASKS — [FILL: project name]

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

**Queue source:** [FILL: the plan this queue is split from, e.g. `docs/2-plans/mvp-scope.md`].

Row format:

```
- [ ] **<ID>** · <LANE> · <what to do> · Needs: <IDs or —> · Done when: <observable check>
```

IDs are `<LANE><n>`, one counter per lane: `UI3`, `BACKEND12`, `OWNER2`, `CAPTION1`.

---

## Now

**Milestone:** —
**Aim:** —

- [ ] **UI1** · UI · First screen / app shell, styled with the project's tokens. · Needs: BACKEND1 · Done when: the shell renders and the flow named in the plan can be walked by hand.
- [ ] **BACKEND1** · BACKEND · Scaffold the repo for the stack in `AGENTS.md`; make dev, test, and build run; record the commands under "Common commands". · Needs: OWNER1 · Done when: the dev server starts, one test passes, and the commands in `AGENTS.md` are the ones that worked.
- [ ] **OWNER1** · OWNER · Fill the blanks: who runs each role in `SETUP.md` (the setup interview, Rule 0); pitch, stack, and the lane ownership table in `AGENTS.md`; the bet, rules, and Roadmap in `docs/0-strategy.md`; the title and **Queue source** in `TASKS.md`; replace `README.md` with the project's own. Then set the **Milestone** and **Aim** above with the `change-direction` skill, or leave them `—` until you know. In an existing repo, answer from the code — see [`ADOPTION.md`](ADOPTION.md) step 3. · Needs: — · Done when: `grep -rn "\[FILL" SETUP.md AGENTS.md docs/` returns nothing, **Confirmed by** in `SETUP.md` names you, `README.md` describes the project rather than the template, and `ADOPTION.md` is deleted.

## Parked — not blocking

_none_

## Recent activity

- 2026-12-13 SETUP OWNER: Added size-based task history: 24 KB / 250 lines active, 128 KB archives. Owner waived Rule 0 for this template-only edit; `SETUP.md` remains unfilled for adopting projects.
- 2026-12-13 SETUP OWNER: Set template 1.1.0 with a version pointer, manifest, `update-template` skill and release migrations; details in `docs/6-template-updates.md`.
- 2026-12-26 SETUP OWNER: Every task now starts in a fresh agent (`delegate_task` in T3 Code, sub-agents elsewhere); one task at a time; tiny chat changes stay in the main thread; `change-direction` ends by recommending `/goal`. Rules 0, 1, 2, 3, 4, 5, 7 and 9 in `AGENTS.md`. Released as template 1.2.0; details in `docs/6-template-updates.md`.

## History

Completed tasks and older activity: [`docs/9-archive/tasks/`](docs/9-archive/tasks/README.md).
