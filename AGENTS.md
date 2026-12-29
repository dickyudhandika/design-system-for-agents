# AGENTS.md

Project context for coding agents (Claude Code, opencode, etc.). Read this first; keep it small and evergreen.

## Project

**ds4a (design-system-for-agents)** — *A reusable design library for AI coding agents: one set of fundamentals, many looks, resolved into the one `DESIGN.md` your agent reads.*

**Stack:**
- An agent skill: the `SKILL.md` router plus markdown in `library/` and `references/`.
- Python 3 scripts, standard library only (`scripts/`); `unittest` tests (`tests/`).
- Installed by `git clone` from GitHub into an agent's skills folder; no build or deploy step. `templates/` code runs in users' projects, not here.

## Layout

- `SETUP.md` — which agent and model run each role in this repo. Read by Rule 0 before anything else.
- `TASKS.md` — the active queue and bounded Recent activity. Completed rows and older activity are in [`docs/9-archive/tasks/`](docs/9-archive/tasks/README.md), loaded only for dependency or history lookups.
- `SKILL.md` — the skill's command router (`init`, `diff`, `tone`, `apply`); its `version:` is the release number.
- `library/` — `core.md` (tone-free contracts and guardrails) and `tones/*.md`. `library/usage.md` is local only (gitignored).
- `references/` — the guides `SKILL.md` loads at runtime. Load-bearing: move or rename nothing here without updating `SKILL.md`.
- `scripts/` — the Python CLI (`resolve`, `build-preview`, `blend`, `specimens`, `apply`, `oklch-to-hex`), the preview's Props panel (`preview-props.js`/`.css`), and the `build-preview-html.ts` reference.
- `templates/` — the starting overlay and the in-framework `/design-system` references users copy into their projects.
- `tests/` — regression tests for the scripts.
- `README.md`, `VISION.md` — the user-facing intro, and the record of the shipped detect → preview → build → codify loop.
- Everything in this repo ships with the skill (users install it with `git clone`), including these planning files.
- `docs/` — single source of truth for product and strategy. **Read first when the question is "what should we build / how does it work / what does this term mean".** Structure: [`docs/README.md`](docs/README.md).
  - `docs/0-strategy.md` — concept, mechanics, playbook, risks, glossary, and the dateless **Roadmap** of stages (Rule 8). The milestone being worked on now is the **Now** block in `TASKS.md`.
  - `docs/1-ideas/` — raw ideas in the owner's words, before any plan (`I##-slug.md`).
  - `docs/2-plans/` — build scopes and plans.
  - `docs/3-features.md` — feature catalog (high level); detail per feature in `docs/3-features/<feature>/`.
  - `docs/5-review.md` — what blocks a task in review, and the reviewer brief (Rule 9).
  - `docs/6-template-updates.md` — how this project takes an upstream template release, its file treatment and migrations. The project's current version is in `.template-upstream.json`.
- `.claude/skills/` — project skills, one folder each; read by Claude Code and opencode (Rule 6).
- `.claude/agents/`, `.opencode/agents/` — one sub-agent file per role, only for people who run tasks outside T3 Code (Rule 7).

## Lanes — the frontier model builds UI, the cheap model builds the backend

Plans in `docs/` are specs. **Execution runs from [`TASKS.md`](TASKS.md)**, where every task has exactly one owner. Which agent and model run each lane is set in [`SETUP.md`](SETUP.md), never here.

| Lane | Who runs it | Owns |
|---|---|---|
| **UI** | the UI row in [`SETUP.md`](SETUP.md) (frontier model) | What a user of ds4a sees and touches: `library/**` (contracts and tones), `templates/**`, and the preview front end: `scripts/preview-props.js`, `scripts/preview-props.css`, `scripts/build-preview-html.ts`. |
| **BACKEND** | the BACKEND row in [`SETUP.md`](SETUP.md) (cheap model) | Scripts and infrastructure: `scripts/*.py`, `tests/**`, `.gitignore`, any dependency or config. |
| **OWNER** | the human | Releases and the `version:` bump in `SKILL.md`, approving rules promoted into `library/core.md`, pushing to GitHub, accounts and licensing. Agents never execute these. |
| **Extra roles** | their rows in [`SETUP.md`](SETUP.md) | What each row's **Owns** column says, e.g. `CAPTION` for captions and posts. |

`docs/**`, `TASKS.md`, `README.md`, `VISION.md`, `SETUP.md`, `AGENTS.md`, `CLAUDE.md`, `SKILL.md`, and `references/**` are shared: update them for your own change. `tests/**` belongs to BACKEND; a UI change that needs a test files a request in `docs/4-contract-requests.md`. A new dependency or config change is BACKEND's call — file a request. The owner can override any rule; record the exception in `TASKS.md` Recent activity.

### Rule 0 — Setup (before Rule 1)

Read [`SETUP.md`](SETUP.md). Stop all work and run the setup interview with the [`grilling`](.claude/skills/grilling/SKILL.md) skill when any of these is true:

- a cell in `SETUP.md` still says `[FILL`;
- `git config user.name` is not the name in **Confirmed by** — a new person inherited someone else's models;
- the work needs a role that is not in `SETUP.md` (e.g. captions with no `CAPTION` row). Never hand it to UI or BACKEND instead.

The interview asks, per role: the agent, the model ID, the effort, the switch command, and for an extra role what it owns and which skill it must load. Write the answers into `SETUP.md`, create the role's sub-agent file if tasks run outside T3 Code (Rule 7), set **Confirmed by** to the current `git config user.name` and today's date, log it in `TASKS.md`, then continue with Rule 1.

### Rule 1 — Pre-flight (before any work)

1. **Who am I?** A session started by a task, review or escalation brief (Rules 7 and 9) takes the role in that brief and skips the rest of this rule. Every other session is the **main thread**: it picks tasks and starts agents for them, and never builds a task itself, even when its own model matches the lane. Any agent and model can be the main thread. Non-task work — capturing an idea, editing docs, answering a question, a tiny change (Rule 7) — stays there.
2. **Read `TASKS.md`.** If a task is `[~]` and this thread started it, finish it first; if its agent is gone, start a fresh one (Rule 7). If this thread did not start it, ask the owner whether another thread is still on it before you touch it.
3. **Otherwise take the first `[ ]` task, top to bottom, whose `Needs` are all `[x]` in the task-history archive.** The queue is newest-first, so that is the newest ready task. Rows under **Parked — not blocking** are not in the queue. Read only the archive entries needed to resolve dependencies.
4. **Owner check.** Look up the task's lane in `SETUP.md`. If this tool can start that agent on that model, go to step 5. If it can't, **stop before touching code**:
   > Next task is `<ID> <title>`, owned by `<ROLE>`. Run it in `<agent>` on `<model>` (`<switch command>`).

   An `OWNER` task is a human task — say so and stop. When you stop here, you may take the next ready task whose lane you can start instead; say so first.

   **One task at a time.** Run tasks in parallel only when the owner asks, each in its own worktree (`isolation: "worktree"` in T3 Code), so checks and review commits never mix. Bring a task's commits back to this branch before you flag it done.
5. **Announce** `Starting <ID> <title> as <ROLE> in a fresh agent`, mark it `[~]`, and delegate it (Rule 7).

### Rule 2 — Stay in your lane

- Edit only files your lane owns. Never edit the other lane's files, even for a "quick fix".
- UI needs data, an endpoint, a field, or a BACKEND fix → add a line to [`docs/4-contract-requests.md`](docs/4-contract-requests.md), mock/continue, and let BACKEND clear it before its next task. Do not build the BACKEND side yourself.
- BACKEND needs a visual, copy, or interaction change → queue it as a `UI` task. Do not edit UI files.
- Work that belongs to an extra role → queue it as that role's task. If the role does not exist yet, Rule 0 sets it up first.
- "Queue it" is the main thread's job. A builder's agent never edits `TASKS.md`; it reports the work and the main thread adds the row.
- A task that crosses lanes is split before it starts: BACKEND contract first, then the UI task with `Needs:` pointing at it.

### Rule 3 — Plans are grilled, then become tasks before code

A doc in `docs/` is a spec, not a work order.

- **Grill before review.** A plan in `docs/2-plans/` moves from `draft` to `reviewed` only after a grilling session with the owner (the [`grilling`](.claude/skills/grilling/SKILL.md) skill; the owner can type `/grill-me`). The plan then carries `**Grilled:** YYYY-MM-DD` and its **Decisions** table is filled from the session. No `Grilled` line → still `draft`.
- When the user says **execute**, **run**, or **build** a plan:
  1. Check the plan has a `**Grilled:**` date. If not, grill it first.
  2. Check `TASKS.md` has a task for every plan item you'll touch.
  3. If not, add them — one lane per task, with `Needs` and `Done when`, at the top of **Now** — **before writing code**. A mixed item becomes a BACKEND task plus a UI task.
  4. If the new tasks serve the **Milestone**, offer the owner the `/goal` command from step 6 of [`change-direction`](.claude/skills/change-direction/SKILL.md) once. Don't wait for an answer.
  5. Only then run the pre-flight and start.

A plan stays `**Status:** reviewed` until all its tasks are `[x]`; then mark it `done` (and archive it unless it's evergreen).

### Rule 4 — Flag done so the next task can start

Done means the task's **Done when** is true (tests pass, flow verified, evidence linked from Recent activity) and, for a task Rule 9 covers, a fresh review returned `pass`. Then the main thread, in the same session:

1. `[~]` → `[x]`, append `— done YYYY-MM-DD`, and move the whole row to **Completed tasks** in the current [task-history archive](docs/9-archive/tasks/README.md).
2. Add one short line to **Recent activity**: `YYYY-MM-DD <ID> <LANE>: <outcome>; <detail doc or commit>`. Reports and measurements belong in the linked doc, not nested activity bullets.
3. Enforce the **24 KB / 250 lines** active-file limit by moving the oldest eligible activity to the archive. Never move open, in-progress, blocked, or parked rows; a `BACKUP: pass` awaiting REVIEW stays active. Archive files rotate at **128 KB**.
4. Run Rule 1 again. The next task gets a new agent, even in the same lane.

Never mark `[x]` if checks fail or a required review has not passed. Blocked outside your lane → `[!]` with the reason and stop.

**Status markers:** `[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked.

### Rule 5 — Ideas are captured, then checked against Now

A new idea, request, or complaint from the owner goes into [`docs/1-ideas/`](docs/1-ideas/README.md) as the next `I##-slug.md` (copy [`_template.md`](docs/1-ideas/_template.md)), status `[ ] raw`, with the owner's words kept verbatim under **Said**.

- Capture only. Do not plan, design, or code it, and do not add it to `TASKS.md`.
- **Then ask the owner once:** "Is this for **Now: <milestone>**?", naming the **Milestone** in the **Now** block of [`TASKS.md`](TASKS.md). The answer is the idea's **Verdict**:

  | Verdict | What happens next |
  |---|---|
  | `milestone` | Build it: a plan in `docs/2-plans/`, grilled, split into tasks under **Now** (Rule 3). |
  | `later` | Park it. It stays in `docs/1-ideas/` as `[~] triaged`. |
  | `new direction` | The owner wants a different milestone: run the [`change-direction`](.claude/skills/change-direction/SKILL.md) skill first (Rule 8). |

- **Never block.** If the owner says "just build it" without choosing, the verdict is `milestone`. The owner can `drop` an idea at any time.
- **A tiny change is not an idea.** The main thread makes it directly (Rule 7), with no idea file.
- **Skip the question** for a fix to work already in `TASKS.md`, and while the **Milestone** is empty (`—`). Then triage as before: the owner or BACKEND sets `build`, `park`, or `drop`.
- An idea never jumps straight to code.

### Rule 6 — Skills live in one place

A skill is an optional how-to an agent loads on demand. It is not a rule: anything every agent must follow belongs in this file or in tests.

- **One folder:** `.claude/skills/<name>/SKILL.md`. Claude Code and opencode both read it, and it is committed. Never copy a skill into another tool's folder (`.opencode/skills/`, `.agents/skills/`). If a new agent reads somewhere else, point that folder here with a symlink.
- **Only skill folders in it.** Every subfolder is scanned as a skill, so no `_template/` folder; use the skeleton below.
- **Write for the strictest reader.** `name` equals the folder name (lowercase letters, digits, single hyphens; at most 64 characters). `description` says what it does and when to use it (at most 1024 characters, in quotes). `SKILL.md` stays under 500 lines; the rest goes in `references/` or `scripts/`. No tool-specific frontmatter such as `disable-model-invocation` in a skill written here.
- **Vendored skills stay verbatim.** A skill copied from another repo is kept byte-for-byte as upstream ships it, tool-specific keys included, and its source is listed below. Update it by copying the new upstream version, never by editing it here.
- **Lane-specific skills** still go in this folder; say the lane in the description.
- **Name the must-use skills.** Whether a skill triggers from its description varies by tool and model, so when a task must use one, say so here or in the task row ("use the `<name>` skill").
- **Done check.** After adding a skill, ask every agent in `SETUP.md` "what skills are available?". All must list it; if not, fix it before marking the task `[x]`.

**Must-use skills:**

| Skill | Source | Use it for |
|---|---|---|
| [`grilling`](.claude/skills/grilling/SKILL.md) | vendored, [`mattpocock/skills`](https://github.com/mattpocock/skills) `skills/productivity/grilling` | Every plan before `reviewed` (Rule 3) and every setup interview (Rule 0). Any agent, any role. |
| [`grill-me`](.claude/skills/grill-me/SKILL.md) | vendored, [`mattpocock/skills`](https://github.com/mattpocock/skills) `skills/productivity/grill-me` | The owner's `/grill-me` command; it only calls `grilling`. |
| [`change-direction`](.claude/skills/change-direction/SKILL.md) | this template | Every change of the **Milestone** or **Aim** in `TASKS.md`, and moving a project off the older phase layout (Rule 8). Any agent, any role; the owner answers. |
| [`update-template`](.claude/skills/update-template/SKILL.md) | this template | Every upstream template update. One project, one branch, one release migration; stop at conflicts. Any agent, any role; the owner approves the diff. |

```md
---
name: example-skill
description: "What it does. Use when the user asks for X, Y, or Z."
---

# example-skill

Instructions.
```

### Rule 7 — Every task starts in a fresh agent

Each task in `TASKS.md` is built by a new agent that knows only its brief, never by continuing the main thread. Old chat then can't steer the work, and the main thread stays short.

T3 Code runs other agents inside it, so check your tools, not your name: **if you can reach a `delegate_task` tool, you are in T3 Code**, even when you are Claude Code, opencode or Codex. The tool is often hidden, so search before you say you don't have it:

- **opencode:** inside `execute`, run `tools.search({ query: "delegate_task" })`, then call the path it returns, such as `tools["t3-code-…"].delegate_task({ … })`.
- **Claude Code:** `ToolSearch` with `delegate_task`.

`delegate_task` reaches every agent T3 Code has, so opencode can start Claude Code with it, and the other way round. A row is out of reach only after `orchestrator_capabilities` (found the same way) does not list it.

| Tool | Start the task with |
|---|---|
| **T3 Code** (you can reach `delegate_task`) | `delegate_task`, never your own sub-agent feature, set to the agent, model and effort in the lane's `SETUP.md` row |
| **Any other tool** | its own sub-agent feature, using the role's sub-agent file: `.claude/agents/<role>.md` in Claude Code, `.opencode/agents/<role>.md` in opencode |

- **Outside T3 Code, the model must be set in that file.** A sub-agent with no model set runs on the main thread's model, so a BACKEND task would silently run on the frontier one. The file holds the full model ID from `SETUP.md`; an example is there. `SETUP.md` wins if they differ. No file for the role → create it before the task starts.
- **Every role runs on its own row.** That includes REVIEW, BACKUP and ESCALATE: a review on the builder's model does not count unless `SETUP.md` says so. The **Agent** column matters too: "Claude Code" means Claude Code, not the same model through opencode. Never swap in another agent or model, even to keep the queue moving or with a note about it; if the row can't be reached, hand off.
- **Check the model.** Every agent reports the model it ran on. If it is not the one in `SETUP.md`, a builder's work goes to the owner before review, and a verdict is thrown away and asked for again.
- **Fresh means empty.** One new agent per task. Never a fork or any mode that copies the main thread's history, and never an agent left over from another task. The same agent may continue only to fix review findings on its own task.
- **The brief carries everything.** If a decision from the chat matters, write it into the task row, plan or feature doc first, then point the brief at it.
- **The builder** edits its lane's files, runs the checks, commits (Rule 9), and reports back. **The main thread** writes the brief, keeps `TASKS.md` and the archive, runs the review loop, and says in the reply which agent and model did the work. It never edits a lane's files itself, except for a tiny change.
- **Keep the main thread light.** It does not reread the builder's code or rerun its checks; the review does that. For a task with no review, it checks only the **Done when**. When the thread gets long, start a new one between tasks, with nothing at `[~]`: `TASKS.md` and `docs/` hold the state.
- **Tiny changes stay in the main thread.** When the owner asks in chat for a wording change or a small visual tweak ("make this button blue"), the main thread makes it directly: no task row, no fresh agent, no review. It is not tiny if it changes logic, data, config or a dependency, touches anything Rule 9 always reviews, or needs a design decision; add a task row for those. Work that already has a row always gets a fresh agent, however small.
- **Stays in the main thread:** the setup interview, ideas, grilling, changing direction, splitting a plan into tasks, and docs edits with no task row.
- **Delegate inside the current session.** Open a separate session, thread or worktree only when the owner asks for one; if you replace one, say the old one is closed.
- **Can't start the agent?** Check what the tool can spawn first. If the lane's agent or model is out of reach, hand off (Rule 1 step 4) and name the missing piece. If the tool has no sub-agents at all, give the owner the brief to paste into a new session. Never fall back to building in the main thread.

```text
You are <ROLE> for task <ID>. This brief is your whole job: skip Rule 1, take no other task, start no other agents.

Task row: <paste the row, with its Done when>
Read: AGENTS.md, <plan or feature doc>
Edit only your lane's files (Rule 2). Run the checks under "Common commands" until they are green. If Rule 9 covers the task, commit it locally (Rule 9 step 2). Never push.
Do not edit TASKS.md or the task-history archive.
Report: the model you ran on, commits, checks run and their results, anything not done, and work for another lane.
Keep the report under 15 lines. No code and no full logs; give file paths and commits instead.
```

### Rule 8 — One milestone, changed on purpose

The **Now** block at the top of [`TASKS.md`](TASKS.md) names one **Milestone** and its **Aim**: one sentence the owner can answer yes or no on its date. Every new idea is checked against it (Rule 5). The stages a milestone comes from are the dateless **Roadmap** in [`docs/0-strategy.md`](docs/0-strategy.md); dates and aims never go there.

- **Only the [`change-direction`](.claude/skills/change-direction/SKILL.md) skill changes the Milestone or the Aim.** Run it when the owner says "change direction" or "new milestone", when an idea's verdict is `new direction`, or when the owner asks to set an empty milestone.
- **A row's place says what it serves.** Rows under **Now** serve the milestone; rows under **Parked — not blocking** wait. There are no phases. A row can help the milestone without counting toward the aim; the aim alone says when the milestone is done.
- **Changing direction never deletes work.** Open rows that no longer serve the new milestone move, unchanged, to **Parked — not blocking**, and the change is one short `DIRECTION` line in Recent activity that says whether the old aim was met. Completed rows and older direction lines may live in the task-history archive.

### Rule 9 — Code gets a fresh review before done

The session that builds a task never approves it. What blocks, the evidence it needs, and the reviewer brief are in [`docs/5-review.md`](docs/5-review.md). The REVIEW, BACKUP and ESCALATE rows are in [`SETUP.md`](SETUP.md).

**Which tasks.** Every task that changes code, config, a migration, or a build. Skip it for docs-only work, a copy, spacing, or timing tweak, content the owner reads before it ships, a tiny change (Rule 7), and `OWNER` tasks. Anything that touches sign-in, user data, payments, secrets, migrations, or deploy is always reviewed, however small.

**The loop.** The task stays `[~]` until it ends. The builder's agent does steps 1 and 2; the main thread runs the rest.

1. **Build,** then run the checks under "Common commands" until they are green.
2. **Commit locally:** this task's files only, staged by path, message starting with the task ID. Leave `TASKS.md` and the task-history archive out, so the diff carries no account from the builder. Never push.
3. **Delegate a fresh REVIEW session** (Rule 7) with the brief in `docs/5-review.md`.
4. `pass` → Rule 4. The `TASKS.md` and task-history archive updates may be their own local commit.
5. `block` → the builder fixes, runs the checks, commits, and a **new** REVIEW session checks.
6. **Second `block`** → ESCALATE gets one fix attempt, briefed with the task row, the commits, and the open findings. For that attempt it may edit the files of the task's lane. It runs the checks and commits, then a new REVIEW session checks.
7. **Still `block`** → `[!]`, with the open findings, for the owner.

- **Owner decisions skip the queue.** A finding that needs a product choice, legal wording, or accepting a risk goes straight to the owner, at any step.
- **Backup reviewer.** REVIEW can't be reached when its delegate fails to start, or ends with no verdict because of a usage limit, a sign-in problem, or an outage. Then delegate to BACKUP with the same brief. A `block` or a slow answer from REVIEW is no reason to switch, and BACKUP never stands in for ESCALATE. A BACKUP `block` counts as a round like any other. A BACKUP `pass` finishes the task (Rule 4) until REVIEW rechecks it.
- **Recheck backup passes.** Before a session takes a task, it looks in Recent activity for a `BACKUP: pass` with no later `REVIEW:` line for that ID, and delegates each one to REVIEW with the same brief and commits. A backup pass awaiting recheck is never pruned into an archive. `pass` → log it. `block` → restore the archived row under **Now** as `[ ]`, put one short findings line with a detail link in Recent activity, and tell the owner, at once if it is security, privacy, or data loss. If REVIEW still can't be reached, carry on and try next session.
- **No reviewer, no done.** If the harness can reach neither REVIEW nor BACKUP, leave the task `[~]` and stop: "Review for `<ID>` runs on `<agent>` on `<model>` (`<switch command>`)." The builder never reviews its own work instead. The owner can waive a review for one task; record it in Recent activity.
- **Log every round in one short Recent activity line,** naming who reviewed: `YYYY-MM-DD <ID> <REVIEW | BACKUP>: <pass | block>, round <n>, <count> blocking, commits <first>..<last>; <detail link if blocked>`.

## Naming

One format for every role, so any agent reads any file. Based on the Google [JavaScript](https://google.github.io/styleguide/jsguide.html), [HTML/CSS](https://google.github.io/styleguide/htmlcssguide.html) and [JSON](https://google.github.io/styleguide/jsoncguide.html) style guides. Where a framework fixes a name (`page.tsx`, `index.ts`, `__init__.py`), the framework wins. New code follows this; existing names are fixed only when a task already touches the file.

| Thing | Format | Example |
|---|---|---|
| Task ID | `<ROLE><n>`, one counter per role | `UI3`, `BACKEND12`, `OWNER2`, `CAPTION1` |
| Files and folders | lowercase ASCII kebab-case, no spaces | `user-card.tsx`, `sync-orders.ts` |
| Ideas · plans · features | `I##-slug.md` · `2-plans/<slug>.md` · `3-features/<feature>/` | `I04-offline-mode.md` |
| Attachments | `assets/<what>-<variant>.<ext>` in the feature folder | `assets/checkout-flow-mobile.png` |
| **UI** — components, classes | UpperCamelCase | `UserCard` |
| **UI** — CSS classes | kebab-case, named for the role, not the look | `.error-status`, not `.red-text` |
| **UI** — HTML `id` | kebab-case, always with a hyphen | `user-profile` |
| **UI** — design tokens | kebab-case, `<group>-<name>` | `color-action`, `space-4` |
| **BACKEND** — API paths | lowercase kebab-case, plural nouns | `/order-items/{id}` |
| **BACKEND** — database tables, columns | snake_case, tables plural | `order_items.created_at` |
| **BACKEND** — env vars | UPPER_SNAKE | `DATABASE_URL` |
| Variables, functions, params | lowerCamelCase, no one-letter names | `drawFace`, `orderTotal` |
| Constants | UPPER_SNAKE at module level only; lowerCamelCase inside a function | `MAX_RETRIES` |
| JSON keys | lowerCamelCase; arrays plural, the rest singular; keys of a map object are free | `lineItems`, `createdAt` |

## Common commands

```bash
# install: none (python3, standard library only)
python3 -m unittest discover -s tests -v                         # test
python3 scripts/resolve.py --tone neutral --stdout               # layers → DESIGN.md
python3 scripts/build-preview.py --project <dir> --tone neutral  # → <dir>/.ds4a/preview.html
# build/deploy: none. A release is a SKILL.md version bump plus a push (OWNER)
```

## Conventions

- **Source of truth for product decisions is `docs/`.** If code and `docs/` disagree, fix the code, then update `docs/`.
- **Keep `docs/` current with every change.** Don't let code land ahead of docs. A new feature → a `docs/3-features/<feature>/` doc plus a `3-features.md` entry; changed behavior → edit that feature doc (and its `**Status:**`); a new secret, env var, or ops step → the relevant feature doc.
- **Archive finished docs.** When a plan/feature doc is fully implemented (or only describes completed one-off work), move it to `docs/9-archive/` instead of deleting it. Evergreen docs (strategy, the feature catalog) stay in `docs/`.
- **Plan docs carry a status.** Every plan/feature doc has a status line under the title: `**Status:** draft | reviewed | done`. `draft` = written, not grilled; `reviewed` = grilled and agreed, not yet executed; `done` = executed. Only `done` docs get moved to `docs/9-archive/`.
- **Keep this file small.** If a rule only matters for one folder, put it in that folder's `AGENTS.md`. Only project-wide rules belong here.
- **No secrets in this file.** Environment variables live in `.env` (gitignored). See `.env.example` for the shape.
- **Don't add comments to code unless asked.** Match existing style.
- **No commits unless explicitly asked,** except the local task commits in Rule 9. Never push unless asked.
