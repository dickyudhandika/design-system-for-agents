---
name: change-direction
description: "Change the project's milestone on purpose: show where the project stands, grill the owner on the new milestone and its aim, write the Now block at the top of TASKS.md, keep the dateless Roadmap in docs/0-strategy.md in step, sort the open rows into Now or Parked, and log the change. It also moves a project on the older layout (phases, For lines, a Now line in the strategy) onto the Now block. Use when the owner says 'change direction' or 'new milestone', when an idea's verdict is 'new direction', or when the owner asks to set an empty milestone. Any agent, any role; the owner answers."
---

# change-direction

The **Now** block at the top of `TASKS.md` names the one milestone the work serves and its **Aim**. This skill is the only way either changes (Rule 8 in `AGENTS.md`). Run the six steps in order, in one session, with the owner. Write no code.

## 1. Show where the project stands

Read `TASKS.md`, `docs/0-strategy.md`, and `docs/1-ideas/`. Show the owner, in one short message:

- **Now:** the milestone and its aim, or "not set". When the aim has a date, say whether it is met, missed, or still open, with the evidence for that answer.
- **Open rows:** how many rows under **Now** are `[ ]`, `[~]`, or `[!]`, and the IDs of the blocked ones.
- **Roadmap:** the stages in `docs/0-strategy.md`, and which one the milestone came from.
- **Ideas waiting:** ideas whose verdict is `later` or `park`, or still empty.
- **Last change:** the latest `DIRECTION` line in Recent activity. If it has been pruned, search numbered task-history archives newest-first, or say "never".

**Older layout.** The project is on an older layout when any of these prints something:

```bash
grep -nE '^## Phase|^\*\*For:\*\*' TASKS.md
grep -n '^\*\*Now:\*\*' docs/0-strategy.md
```

Say so in the same message. Its old **Now** line and the gate in that stage's row are the starting point for step 2, and steps 3 and 4 move it onto the Now block.

**First change only.** If neither Recent activity nor the task-history archives have a `DIRECTION` line and `docs/0-strategy.md` has a `**Came from:**` line (the research or bet the project started from), read the milestones or conclusions there now. They are a starting point for the Roadmap, not something to keep in sync: never read them again on a later run.

## 2. Grill the new milestone

Use the [`grilling`](../grilling/SKILL.md) skill. The decisions to settle:

- **The milestone:** the Roadmap stage it serves, or a new stage to add to the Roadmap.
- **The aim:** one sentence the owner can answer yes or no on a given day, with that day written `YYYY-MM-DD`. Push back until it passes:
  - "Build a consistent weekly cadence" is a direction, not an aim. It belongs in the Roadmap.
  - "All four primary slots posted by 2026-12-11, each with a live URL in the calendar" is an aim.

Work that helps the milestone without counting toward the aim, such as an optional extra, still goes under **Now**. The aim alone says when the milestone is done; change the aim only when what "done" means has changed.

Stop when the owner confirms you share the same picture.

## 3. Write the Now block

1. In `TASKS.md`, directly under `## Now`, set the two lines:

   ```md
   **Milestone:** <the stage name>
   **Aim:** <one yes-or-no sentence with its YYYY-MM-DD date>
   ```

2. If the milestone's stage is new, add it to the Roadmap in `docs/0-strategy.md`: Stage · What it proves, with no dates. Keep finished stages in the Roadmap. Never put a date, an aim, or a Now line in the strategy.

**Older layout.** Also, in the same session:

- In `docs/0-strategy.md`, rename "Stages and gates" to "Roadmap", keep one row per stage with what it proves and no dates or gates, and delete the `**Now:**` line. The old gate of the stage you are moving off goes into the DIRECTION line in step 5.
- In `TASKS.md`, add `## Now` with the two lines above the first phase, and replace the header line about phases (`**Every phase says who it serves:**`) with the **Now** line from the template header.

## 4. Sort the open rows

For every open row (`[ ]`, `[~]`, `[!]`) under **Now**, and in an older layout every open row in a phase, propose one label and show the whole list at once:

- `keep`: it helps reach the new aim.
- `park`: not now.

The owner changes any line, then confirms. Then:

- **Kept rows** stay under **Now**. From phases, they move under **Now** in the order they had, newest first.
- **Parked rows** move under **Parked — not blocking**, unchanged, beneath a heading `### Parked YYYY-MM-DD: <the milestone they served, or "unsorted">`. A later direction change can move them back up the same way.
- **What is left of each phase** once its open rows have moved, its heading, intro and `[x]` rows, moves to **Completed tasks** in the current task-history archive unchanged: the heading becomes `###` (and a `###` inside it becomes `####`), and its `**For:**` line goes. A phase with nothing left but its heading goes entirely. Follow the archive's 128 KB rotation rule.
- **Ideas:** rows from an idea whose verdict was `new direction`, and that led to this run, go under **Now**.

Never delete a row, and never change a row's text or ID. Leave `[~]` rows under **Now** unless the owner says otherwise. If two open rows share an ID, show both and ask the owner which one stays open; mark the other `[x]` with its reason, without changing its text, and move it to **Completed tasks** in the current archive.

## 5. Log it

Add one short line to **Recent activity** in `TASKS.md`, the same way Rule 4 does:

`YYYY-MM-DD DIRECTION OWNER: <old milestone, or "not set"> → <new milestone>. Old aim: <met | missed | not set>. Why: <the owner's short reason>. Parked: <row IDs, or "none">.`

Keep the aim, evidence, and any longer owner explanation in the plan or feature doc and link it from the line when needed. On an older layout, add `Moved onto the Now block.` Preserve the old stage's **What ships** and **Not in it** text in its plan or the task-history archive, so the scope the owner wrote is kept without growing the active file. Then apply the active-file size rule in `docs/9-archive/tasks/README.md`.

## 6. Recommend how to run it

Name the first ready task under **Now** (Rule 1, step 3) in one line. Then recommend one next step:

- **No ready agent task under Now** (none at all, or only `OWNER` rows): name what comes first, a plan to grill and split into tasks (Rule 3) or the `OWNER` task. Say that a `/goal` command comes after that. Do not show it yet.
- **One ready agent task or more:** give the owner this command to paste. `/goal` is a command only the owner can start, so never claim it is running.

  ```text
  /goal No [ ] or [~] agent row is left under Now in TASKS.md. Follow AGENTS.md: one task at a time, a fresh agent per task, review passed before done. After each task, show the rows still open. Stop when the next step needs the owner, a task is [!], or 5 tasks are done.
  ```

  Add one line: "`/goal` is built into Claude Code, Codex and opencode. In a tool without it, or in opencode inside T3 Code, paste the same text without `/goal`." There, opencode's `/goal` can't see `delegate_task` agents: it asks "done yet?" every few seconds until its 50-round limit pauses it. T3 Code wakes the main thread when an agent finishes, so the plain text is enough. Never create a skill or command named `goal`; it would clash with the built-in one. If more than 5 agent tasks are open, also say to start a new main thread and paste it again after each 5, so the thread stays short.

Never suggest `/goal` for this skill, a grilling session, or the setup interview: they need the owner's answers.
