# Plan: OMP Lane Orchestration — Terminal-Only (No MCP)

Date: 2026-09-10 · Branch: main · Repo: /Users/thenom4design/Documents/design-system-for-agents

## Goal

Install an `omp-lane` orchestration skill for Hermes (terminal-only, no MCP) that lets any
Hermes profile drive `omp` as a coding worker via proven `-p` launch recipes, verified live by
a git-compliant scratch-repo smoke test and a real coding turn.

## Current context / assumptions

- **omp installed**: v18.1.13 at `/Users/thenom4design/.bun/bin/omp` (verified in prior turn).
- **omp providers wired**: `~/.omp/agent/models.yml` has `9router:` (baseUrl `http://localhost:20128/v1`,
  openai-completions, key set, discovery enabled). `~/.omp/agent/config.yml` has modelRoles:
  default=9router/glm-5.3-flash, smol/commit/tiny/vision=9router/super-super-model,
  slow/plan/advisor=9router/glm-5.3, task=9router/glm-5.2 (already verified).
- **Smoke test passed** in prior turn: `omp -p --model 9router/glm-5.3-flash --approval-mode yolo --max-time 90 "Reply with exactly: OMP_SMOKE_OK" </dev/null` → `OMP_SMOKE_OK`, exit 0.
- ** omp hardening flags**: this omp build does NOT expose `--max-turns`. It DOES have
  `--max-time=<value>` (documented: `e.g. 600, 10m, 1h`), `--mode=json`, and an `acp` command.
  Do not use flags not shown by `omp --help`.
- **CRITICAL omp pitfall**: omp refuses to start inside a git repo without config — it errors
  with `No AI provider is configured` and aborts. The scratch smoke test must run in a
  NON-git dir or use an explicit provider flag. This was discovered in a prior session.
- **macOS has no `timeout` command** — do not use `timeout`; the terminal tool's own timeout
  parameter is the wall-clock guard.
- **Hermes MCP list is clean of omp** — no omp MCP bridge will be installed (per user decision).
- **Skill location**: `~/.hermes/skills/autonomous-ai-agents/omp-lane/SKILL.md` — sits beside the
  existing `codex`, `opencode`, `pi-coding-agent` skills in the same category.
- **References**: patterns distilled from loktar00/agent-skills `omp-orchestration` SKILL.md
  (provenance: ~90 real omp turns, 10 models, 5 providers), AWS cli-agent-orchestrator docs,
  and the htdocs.dev 2026 multi-agent guide. All pre-researched; implementer need not re-search.

## Architecture / proposed approach

Create one new Hermes skill (SKILL.md + one reference file) that encodes the terminal
orchestration recipe: lane = any working directory (no `omp lane` subcommand exists in this
build), work happens via `omp -p` one-shot launches with `--approval-mode yolo --max-time`,
`</dev/null` stdin guard, and an `EXIT $` sentinel for background polling. Verification is
always done by the orchestrator (Hermes), never trusted from the builder's self-report. Test
the skill by exercising every command in it in a disposable `/tmp` lane: smoke test, a real
coding turn, failure-mode drills (missing dir, bad model), then copy the final skill into
place. No Hermes config changes, no MCP, no git commits to user repos.

## Step-by-step tasks

Each task is bite-sized. Run from the repo root unless told otherwise. A `scratch/` dir under
the repo keeps the lane disposable and out of the way; delete at the end.

---

### Task 0 — Preflight (2 min)

1. Confirm omp and Hermes alive:

```bash
omp --version && hermes --version
```

Expected: `omp/18.1.13` (or newer), `Hermes Agent v0.21.0` (or newer).

2. Confirm the 9router provider is registered:

```bash
grep -A4 '^  9router:' ~/.omp/agent/models.yml
```

Expected output includes `baseUrl: http://localhost:20128/v1` and `api: openai-completions`.

3. Confirm `--max-time` flag exists in this omp build (guard against version drift):

```bash
omp --help 2>&1 | grep -E 'max-time|mode=<value>|approval-mode'
```

Expected: lines showing `--max-time=<value>`, `--mode=<value>`, `--approval-mode=<value>`.
If `--max-time` is missing (older omp), stop and ask the user before proceeding.

4. Create the lane dir (NOT a git repo — see pitfall above):

```bash
mkdir -p /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane && cd /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane && pwd
```

Expected: the path printed, no errors.

Commit: nothing to commit yet (scratch lane).

---

### Task 1 — Author the skill: `SKILL.md` (5 min)

Write the full skill file at
`/Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane/SKILL.md`:

````markdown
---
name: omp-lane
description: "Drive omp (oh-my-pi) as a coding worker from the terminal — one-shot `-p` launches, lane setup, failure recovery, verification. Use when delegating a coding task to omp from any Hermes profile, or when an omp turn misbehaves."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [Coding-Agent, OMP, Orchestration]
    related_skills: [codex, opencode, pi-coding-agent]
---

# OMP Lane Orchestration (terminal-only)

Use `omp` as the builder. You (Hermes profile) are the orchestrator. You never write the
deliverable yourself — you set up the lane, launch bounded `omp -p` turns, verify what comes
back mechanically, and report. No MCP needed; everything runs through the terminal.

## What omp is here

`omp` is a CLI coding-agent harness. Point it at a model, give it a prompt, it runs an agentic
loop (read/write/bash/grep/LSP tools) inside its current working directory. **cwd is the
contract**: at launch it loads `<cwd>/.omp/AGENTS.md` (builder role + brief), `.omp/RULES.md`
(non-negotiables), and `.omp/config.yml` if present. Always launch from the lane directory.

## When to use / not use

Use when: a coding task benefits from a dedicated cheap/fast model loop while Hermes keeps
orchestration context (matches the Architect(hermes)→Executor(omp)→Reviewer(hermes) loop).
Do NOT use when: the task is 1-2 file edits Hermes can do itself faster (turn setup overhead
~30-60s); the repo has no clear AGENTS.md contract; task is not verifiable mechanically.

## The canonical launch

```bash
cd <LANE_DIR> && omp -p \
  --model 9router/glm-5.3-flash \
  --approval-mode yolo \
  --max-time 4800 \
  @prompts/turn-01.md \
  "Implement the attached turn exactly; where the prompt gives explicit numbers the prompt wins; finish with checks + a NOTES.md checkpoint" \
  </dev/null > build/turn-logs/turn-01.log 2>&1; echo "EXIT $?" >> build/turn-logs/turn-01.log
```

Why each flag:
- `-p` non-interactive: process prompt, exit. No TTY needed.
- `--approval-mode yolo` auto-approves tools (required unattended).
- `--max-time <seconds|10m|1h>` hard cap; expiry prints `Deadline exceeded`, exit 1.
- `@file` inlines a text file into the message.
- `</dev/null` is MANDATORY in scripts — omp can block on stdin without it.
- `echo "EXIT $?"` sentinel is the completion signal for background polling.
- Model: `--model 9router/<id>` fuzzy-matches; falls back to modelRoles in
  `~/.omp/agent/config.yml` (default/smol/slow/plan/commit/tiny/task/advisor/vision).

macOS note: no `timeout` command — use the terminal tool's timeout parameter as wall-clock
guard; inside scripts rely on `--max-time`.

## Lane setup (per coding task)

1. Create a lane directory (scratch, worktree, or repo subfolder).
2. Seed the skeleton yourself (entry files, deps, lint tooling) — never make the builder
   scaffold; wasted turns and divergent layouts.
3. Write `.omp/AGENTS.md` — builder role, goal, repo layout, how its work will be verified,
   hard constraints (e.g. "no CDNs", "≤250 lines/file", "do not start servers").
4. Decompose the goal into numbered turn prompts (`prompts/turn-01.md` ...). Each turn:
   - one focused ≤80-min task;
   - an explicit ACCEPTANCE section you can check mechanically (exact API names, file
     outputs, numeric specs) — this is your verification script;
   - "where this prompt gives explicit numbers, the prompt wins";
   - ends with "append a checkpoint to NOTES.md". Each `-p` launch is a FRESH context:
     repo state + NOTES.md are the builder's only memory.
5. **Pitfall — git repos**: omp refuses to start inside a git repo without provider config.
   Either run the lane outside git, or seed `.omp/config.yml` with the 9router provider
   before launching. For scratch smoke tests, prefer a plain (non-git) directory.

## Failure modes (memorize this table)

| Signal | Meaning | Your move |
| --- | --- | --- |
| `EXIT 0` | turn finished | verify (next section) |
| `EXIT 1` + `Deadline exceeded` | capped; work usually mostly landed | salvage: check files, run acceptance checks, write missing NOTES checkpoint yourself (labelled orchestrator-written); relaunch only if essentials missing |
| `EXIT 1` + provider error | upstream died mid-generation | inspect what landed; relaunch with a CONTINUE preamble ("repo state is: <files+APIs>; do not rewrite; remaining scope: ") |
| log stuck `Working...`, no EXIT, session jsonl stale >20 min | silent process death | treat as dead; salvage or CONTINUE — landed code was substantially complete every observed time |
| `EXIT 0`, zero work | provider returned empty completion | relaunch as-is |

Liveness check for a running turn: newest file mtime in
`~/.omp/agent/sessions/--<cwd-with-dashes>--/`. The log's `Working...` heartbeat is NOT a
health signal; the session jsonl growth is.

## Verification discipline

- Verify independently, mechanically, every turn. Run the acceptance checks yourself.
- "It exited 0" and the builder's self-report are NOT verification.
- You may hand-patch small MECHANICAL slips yourself (a dropped wiring line, a units/scale
  constant). Log every patch in the lane's `build/patches.log`. Never hand-patch logic or
  design — relaunch a focused turn instead.
- Commit per verified turn (pathspec-commit, never a bare `git commit` in shared worktrees).

## Cross-model bug classes worth forewarning in prompts

1. Built-but-never-connected: module written but never imported/registered/called. Diff the
   full wiring after integration-heavy turns.
2. Dual-path event handling: hooking a wrapper API OR real events, not both. Require both.
3. Magnitude miscalibration (visual): forces/colors/geometry off by 2-3x. Verify with
   measured capture, not by reading code.
4. Rewiring regressions: edits to a shared entrypoint silently dropping unrelated lines.
   Diff the entrypoint after every turn that touches it.

## Quickstart recipe

User: "use omp to build X" →
1. Scaffold the lane: skeleton + `.omp/AGENTS.md` + `.omp/RULES.md` + turn prompts with
   acceptance criteria. Serve/preview infra is YOURS to run, not the builder's.
2. Launch turn 1 as a background task; poll for EXIT; on failure use the table above.
3. Verify; hand-patch mechanical slips (logged) or relaunch focused turns.
4. Commit per verified turn (pathspec).
5. Repeat through the final turn. Report per-turn results, the patch tally, token totals.

## Model roles (this machine)

`~/.omp/agent/config.yml` modelRoles (all via 9Router, `http://localhost:20128/v1`):

| Role | Model | Use for |
| --- | --- | --- |
| default | 9router/glm-5.3-flash | default builder loop |
| smol / commit / tiny | 9router/super-super-model | fast utility calls |
| slow / plan / advisor | 9router/glm-5.3 | deep reasoning turns |
| task | 9router/glm-5.2 | task-model turns |
| vision | 9router/super-super-model | image-in turns |

Override per launch: `--model 9router/<id>`, or role-specific: `--smol`, `--slow`, `--plan`.
````

Commit (in the ds4a repo — this is a repo file, safe to commit):

```bash
cd /Users/thenom4design/Documents/design-system-for-agents && git add scratch/omp-lane/SKILL.md && git commit -m "feat: omp-lane skill draft (scratch)" -- scratch/omp-lane/SKILL.md
```

Expected: commit created. (Full plan-file commit happens in Task 4.)

---

### Task 2 — Live smoke test of the skill's launch recipe (5 min)

Goal: prove the exact launch command in the skill works against 9Router, non-git dir.

```bash
cd /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane \
  && mkdir -p build/turn-logs \
  && omp -p \
       --model 9router/glm-5.3-flash \
       --approval-mode yolo \
       --max-time 300 \
       "Reply with exactly: OMP_LANE_SMOKE_OK and nothing else" \
       </dev/null > build/turn-logs/smoke.log 2>&1; echo "EXIT $?" >> build/turn-logs/smoke.log
```

Then verify:

```bash
tail -3 /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane/build/turn-logs/s moke.log
```

Expected:
```
OMP_LANE_SMOKE_OK
EXIT 0
```

If `EXIT 1` with `No AI provider is configured` — the lane accidentally became a git repo;
delete any `.git` and rerun. If `EXIT 1` with a 401/400 — 9Router is down or the model id
changed; report back to the user, do not retry more than twice.

---

### Task 3 — Real coding turn + failure drills (10 min)

3a. Seed a tiny builder brief (still in the scratch lane, non-git):

```bash
mkdir -p /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane/.omp /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane/prompts
```

Write `.omp/AGENTS.md`:

```markdown
# Builder brief
You are a coding worker inside a scratch lane. Implement exactly what each turn prompt
specifies. No network calls. No servers. Keep files under 100 lines. Append a checkpoint
to NOTES.md after each turn.
```

Write `prompts/turn-01.md`:

````markdown
# Turn 01 — FizzBuzz module

Create `fizzbuzz.py` at the lane root with:

```python
def fizzbuzz(n: int) -> str:
    if n % 15 == 0: return "FizzBuzz"
    if n % 3 == 0: return "Fizz"
    if n % 5 == 0: return "Buzz"
    return str(n)
```

## ACCEPTANCE
- `python3 -c "from fizzbuzz import fizzbuzz; print(fizzbuzz(15))"` prints `FizzBuzz`
- `python3 -c "from fizzbuzz import fizzbuzz; print(fizzbuzz(3))"` prints `Fizz`
- `python3 -c "from fizzbuzz import fizzbuzz; print(fizzbuzz(7))"` prints `7`

Append a checkpoint to NOTES.md.
````

3b. Launch the turn (same recipe as Task 2, pointing at the prompt file):

```bash
cd /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane \
  && omp -p \
       --model 9router/glm-5.3-flash \
       --approval-mode yolo \
       --max-time 600 \
       @prompts/turn-01.md \
       "Implement the attached turn exactly; the ACCEPTANCE section is your definition of done; finish with checks + a NOTES.md checkpoint" \
       </dev/null > build/turn-logs/turn-01.log 2>&1; echo "EXIT $?" >> build/turn-logs/turn-01.log
```

3c. Verify independently (mechanical, per skill):

```bash
cd /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane \
  && python3 -c "from fizzbuzz import fizzbuzz; [print(fizzbuzz(i)) for i in (3,5,15,7)]"
```

Expected exactly:
```
Fizz
Buzz
FizzBuzz
7
```

Then check the log tail for `EXIT 0` and a NOTES.md checkpoint exists:

```bash
tail -2 build/turn-logs/turn-01.log && test -f NOTES.md && echo "NOTES_OK"
```

3d. Failure drills (prove the failure table):

- **Bad model id** (expect EXIT 1 + provider/model error):

```bash
cd /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane \
  && omp -p --model 9router/does-not-exist --approval-mode yolo --max-time 60 \
       "say hi" </dev/null > build/turn-logs/drill-badmodel.log 2>&1; echo "EXIT $?" >> build/turn-logs/drill-badmodel.log
tail -3 build/turn-logs/drill-badmodel.log
```

Expected: `EXIT 1` plus a model/provider error line.

- **Missing stdin guard** (prove `</dev/null` matters): run the same command WITHOUT
  `</dev/null` for a quick reply; if it hangs >20s, kill via the terminal tool, and note
  the hang as the reason the guard is mandatory.

3e. Correctness check of the skill file itself:

```bash
cd /Users/thenom4design/Documents/design-system-for-agents \
  && python3 -c "
import re,sys
t=open('scratch/omp-lane/SKILL.md').read()
errs=[]
if '---' not in t: errs.append('no frontmatter')
m=re.search(r'^name: (.+)$',t,re.M); assert m, 'no name'
m2=re.search(r'^description: (.+)$',t,re.M); assert m2, 'no description'
for req in ['--approval-mode yolo','</dev/null','--max-time','NOTES.md','EXIT','FAILURE','failure modes'.title()]:
    if req.lower() not in t.lower(): errs.append('missing: '+req)
print('ERRORS:',errs if errs else 'none')
sys.exit(1 if errs else 0)
"
```

Expected: `ERRORS: none`, exit 0.

---

### Task 4 — Install skill + cleanup (3 min)

4a. Copy the tested skill into the live skill dir:

```bash
mkdir -p ~/.hermes/skills/autonomous-ai-agents/omp-lane \
  && cp /Users/thenom4design/Documents/design-system-for-agents/scratch/omp-lane/SKILL.md \
        ~/.hermes/skills/autonomous-ai-agents/omp-lane/SKILL.md
```

Verify:

```bash
head -5 ~/.hermes/skills/autonomous-ai-agents/omp-lane/SKILL.md
```

Expected: frontmatter starting with `---` and `name: omp-lane`.

4b. Final commit of the plan file (not scratch — keep scratch out of git):

```bash
cd /Users/thenom4design/Documents/design-system-for-agents \
  && git add .hermes/plans/2026-09-10_081335-omp-lane-terminal-only.md \
  && git commit -m "docs: plan — omp lane orchestration terminal-only (no MCP)" -- .hermes/plans/2026-09-10_081335-omp-lane-terminal-only.md
```

4c. Cleanup scratch lane:

```bash
rm -rf /Users/thenom4design/Documents/design-system-for-agents/scratch
```

4d. Sanity: `hermes` still boots, skill discoverable (optional but recommended):

```bash
hermes skills list 2>/dev/null | grep -i omp || ls ~/.hermes/skills/autonomous-ai-agents/ | grep omp-lane
```

Expected: `omp-lane` appears.

## Tests / validation summary

TDD-style: every recipe claim in SKILL.md is exercised before it ships.

| Skill claim | Test | Expected |
| --- | --- | --- |
| Launch recipe works | Task 2 smoke | `OMP_LANE_SMOKE_OK` + `EXIT 0` |
| Acceptance-verification loop | Task 3a-3c fizzbuzz | exact 4-line output + `NOTES_OK` |
| Failure table row 2 | Task 3d bad model | `EXIT 1` + provider error |
| stdin guard necessity | Task 3d no-redirect | hang → kill → documented |
| Skill file validity | Task 3e python check | `ERRORS: none` |
| Install success | Task 4a/4d head + grep | frontmatter + name visible |

Commit checkpoints: after Task 1 (draft), after Task 4b (plan file). No user-repo code is
touched; the scratch lane is disposable.

## Risks, tradeoffs, open questions

**Risks**
- omp version drift: flags verified on v18.1.13; Task 0 step 3 re-checks `--max-time` before
  anything runs. If missing → stop and ask.
- 9Router availability: smoke tests hit the live gateway. If 401/400 → report, don't hammer.
- Non-git lane vs worktree: real projects will want worktree lanes, which are git repos —
  the git-repo refusal pitfall then requires `.omp/config.yml` seeding (documented in skill,
  not yet exercised in this plan's tests — flagged as an open question).
- No `--max-turns` in this omp build: runaway builders are bounded only by `--max-time`.
  Mitigation: keep turn prompts ≤80-min-scoped.

**Tradeoffs**
- Skill > MCP bridge (user decision): +zero infra, works from any profile via terminal;
  −no programmatic JSON event stream (omp `--mode=json` exists but is out of scope here).
- `--approval-mode yolo` is required for unattended turns but removes per-tool approval;
  acceptable only inside disposable/scratch lanes or worktrees.

**Open questions**
- Should a future iteration add `--mode=json` parsing for structured turn results?
- Should the skill grow a "lane per model" benchmark mode (same prompt, N models, compare)?
- Does the user want the human-validation gate (reject → new card) folded into this skill,
  or kept as a separate kanban-review pattern?
