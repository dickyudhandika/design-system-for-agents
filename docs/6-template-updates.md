# Template updates

How a project takes an upstream change from [`lockedin-project-structure`](https://github.com/dickyudhandika/lockedin-project-structure). Evergreen: this file stays after adoption and is replaced by the updater when the template changes.

## The contract

- **`/.template-upstream.json`** in each project records the template `version` it was last updated to.
- **`/.template-manifest.json`** in the template declares the latest release and how each kind of file is handled.
- **`update-template`** is the skill the updater follows. The version, manifest and migration notes travel together.

Versions use values such as `1.1.0`; tag the template commit with that version when publishing. A project with no pointer file is **unversioned** and updates through the migration section for the release.

## File treatment

| Group | Meaning |
|---|---|
| `replace` | Template-owned; copy the new version over the project's copy. |
| `merge` | Shared rules; reconcile the project's lane names, rule numbers and local additions with the template. |
| `migrate` | Never overwrite. Transform the project's live data using the release migration. |
| `never` | Project-owned. The updater does not write these files. |

The source of truth for the lists is [`.template-manifest.json`](../.template-manifest.json). Match the most specific path first, so an exact `merge` file overrides a broader `never` glob. A file added by the template is not copied until the manifest names it.

## Updating one project

1. Read `.template-upstream.json` and the template's `.template-manifest.json`.
2. Confirm the version is behind. A matching version means no update.
3. Make a branch from the project's current default branch, for example `template/update-1.1.0`. Never update `main` directly.
4. Read the release migration below and follow it before merging shared rules.
5. Apply `replace`, reconcile `merge`, transform `migrate`, and leave `never` untouched.
6. Write the new `version` into `.template-upstream.json`. An unversioned project gets the file for the first time.
7. Run the project's checks. Show the full diff. Ask the owner before committing or pushing.
8. Add one short line to `TASKS.md` Recent activity: version, outcome, detail link.

If the project has uncommitted work or an agent is working, stop before changing anything. A batch updater prepares one branch per project; it never pushes or merges them automatically.

## Migration 1.1.0 — task history

This release bounds `TASKS.md` by size. Nothing is deleted.

1. Create `docs/9-archive/tasks/` from the template and copy `001.md` if the project has no archives.
2. Move every completed `[x]` row from `TASKS.md` into `001.md` under **Completed tasks**, newest row at the bottom. Keep the row text and its `— done YYYY-MM-DD`.
3. Move the old **Log** entries into `001.md` under **Activity**. Preserve them verbatim.
4. Replace **Done** and **Log** in `TASKS.md` with **Recent activity** and **History**. Keep only activity that fits the active-file limit; move the rest to `001.md`.
5. Add the active-file size rule to the top of `TASKS.md`: rotate at 24 KB or 250 lines, archives at 128 KB. Never archive open, in-progress, blocked or parked rows; keep a `BACKUP: pass` awaiting REVIEW active.
6. Reconcile the `Needs`, close, direction and review rules from `AGENTS.md`, `.claude/skills/change-direction/SKILL.md` and the updated docs. Archived `[x]` IDs satisfy dependencies.
7. Write `"version": "1.1.0"` to `.template-upstream.json`.

The first project gets the update alone. Only after its checks pass and the owner approves the diff should the same procedure run across other projects.

## Migration 1.2.0 — fresh agent per task

Every task in `TASKS.md` is now built by a new agent, never by the main thread. No task row moves or changes. Finish or hand back any `[~]` task before you start.

Find each rule by its heading, not its number: projects number them differently. Where the template text says "Rule 7" or "Rule 9", write the project's own number. Keep the project's lane names, extra roles and owner decisions, such as review being turned off.

1. **`AGENTS.md`, the delegation rule.** Replace "Delegate inside the session" with the template's "Every task starts in a fresh agent". If the project has no such rule, add it under the next free number. If it has its own version, such as one lane's pass, keep what is specific to the project below the new text.
2. **`AGENTS.md`, the other rules.** Reconcile setup, pre-flight, lanes, plans, flag done, ideas and review with the template, plus the two sub-agent folders under **Layout**. The main thread picks tasks, sends briefs and keeps `TASKS.md`; the builder's agent builds and commits.
3. **`TASKS.md`.** Add the template's "Every task starts in a fresh agent" note under the **Newest first** line, and drop that line's "If its owner is not your lane, stop and hand off" sentence. Touch nothing else but Recent activity.
4. **`SETUP.md`.** Add the template's **How a role starts** section above **Required roles**, and reconcile the sentences around it. Never change a filled cell, an extra role or **Confirmed by**.
5. **Sub-agent files.** Only if the owner runs tasks outside T3 Code: create one file per role from the examples in `SETUP.md`, with the model and effort from its row. Ask if you don't know.
6. **`docs/5-review.md` and `change-direction`.** Reconcile who sends the brief, the `Model:` line in the verdict, and step 6 with the `/goal` command. Never create a skill or command named `goal`.
7. **Check it.** From a new main thread, start one agent for each role in `SETUP.md` and ask only which model it runs on. Each must match its row. If one can't be started, tell the owner.
8. Write `"version": "1.2.0"` to `.template-upstream.json`.

Stop and ask the owner if a project rule says the main thread should build a task itself.

## Batch updates

The Now board detects all active projects and starts one guided update per project. A batch means **detect all, prepare selected, review each**. There is no update-all-and-push path.

## Releasing the template

1. Make the template change and update `.template-manifest.json`: `version`, `released`, `summary`, `migration`, and any path-list changes.
2. Add a migration section here for anything a project must transform rather than copy.
3. Set `.template-upstream.json` in the template to the same version.
4. Commit, tag the commit with the version (`1.1.0`), and push the tag.
5. Update one pilot project through the Now board. Only after its diff and checks pass, offer the release to the rest.

Never reuse a version or rewrite a published migration. A project that skipped releases follows the migrations in order.

## Releases

| Version | Released | Summary |
|---|---|---|
| `1.2.0` | 2026-12-26 | Every task starts in a fresh agent; tiny chat changes stay in the main thread; `change-direction` ends with a `/goal` command. |
| `1.1.0` | 2026-12-13 | Size-based task history archives; bounded `TASKS.md`; archive-aware dependencies and reviews. |
