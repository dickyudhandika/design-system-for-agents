# Review — what blocks a task

The standard for the fresh review in Rule 9 of [`AGENTS.md`](../AGENTS.md), which holds the loop. Evergreen; never moves to `9-archive/`. Only the owner changes it: a builder or reviewer never edits it during a task.

## What blocks

| # | Blocks | The reviewer must show |
|---|---|---|
| 1 | The task's **Done when** is not met | Which part, and what happens instead |
| 2 | A bug | The input or steps that trigger it |
| 3 | A security, privacy, or data-loss problem | Who can do what, or what gets lost |
| 4 | A project rule is broken | The rule number under "Rules of the game" in [`0-strategy.md`](0-strategy.md), and the line that breaks it |
| 5 | A test is weakened, skipped, or deleted to get green, or a file outside the task's lane is edited | The changed line |

- **No evidence, no block.** Without it a finding is a note. Notes never block: style, "could be cleaner", ideas outside the task, risks with no scenario.
- **Writing a problem down does not clear it.** A "known limit" in a doc or a comment still blocks unless the owner accepted it, with a Recent activity line saying so.
- **Judgement rules block only on a clear case.** "Tap targets are at least 44px" can be checked. For a rule like "friendly tone", quote the line that plainly breaks it, or make it a note. Write project rules so they can be checked.
- **Older problems do not block.** A problem the task did not add or make worse is listed apart. The main thread queues it as a task for its lane, and tells the owner at once if it is security, privacy, or data loss.
- **What cannot be verified is said, not guessed.** A check that needs a deploy, a device, or an account the reviewer may not use is listed under "Not verified". It is neither a pass nor a block on its own.

## Reviewer brief

The main thread sends this and nothing that argues the builder's case: no summary of the work and no reasons. The only thing quoted from Recent activity or its archive is what the owner accepted.

```text
You are REVIEW for task <ID>. You did not build it. This brief is your whole job: skip Rule 1, take no tasks, start no other agents.

Task row: <paste the row, with its Done when>
Change: commits <first>..<last>
Read: docs/5-review.md (what blocks), docs/0-strategy.md "Rules of the game", <feature doc or plan>
Accepted by the owner: <each accepted limit, with its date, or "none">
Earlier findings (re-review only): <the previous reviewer's blocking findings, unedited>

Do not read Recent activity in TASKS.md or the task-history archive.
Do not edit or commit anything in the repo. Do not deploy, call remote services, or read secrets.
You may run the checks under "Common commands" that change no tracked file and touch nothing remote. Throwaway scripts go outside the repo.
If nothing blocks, say pass. Do not invent findings.
```

## Verdict format

```text
Verdict: pass | block
Model: <the model you ran on>
Blocking: <blocker #> · <file:line> · <problem> · <evidence> · <ran it | read only> · <fix direction>
Older problems: <one line each>
Notes: <five at most>
Not verified: <what, and why>
```

Mark a finding that needs the owner's decision with `OWNER DECISION`.

## Reviewing code that is already built

For an audit with no task diff, name the files in **Change** instead of commits, and list the task rows they were built for. The same blockers apply to everything in scope, however old. Nothing changes status: each finding the owner wants fixed becomes a task.
