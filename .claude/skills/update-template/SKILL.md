---
name: update-template
description: "Update a project created from lockedin-project-structure to a newer template version. Use when the Now board offers a template update, the project's .template-upstream.json is behind the template's .template-manifest.json, or the owner asks to apply an upstream template release."
---

# update-template

Bring one project up to a template release without overwriting its product work. Work on a branch and ask before committing.

## 1. Check the starting point

Read:

- `.template-upstream.json` in the project: the version it is on, or no file when unversioned.
- `.template-manifest.json` in the template: the latest version and each path's treatment.
- The release migration in `docs/6-template-updates.md`.

The template is normally at `~/code/personal/lockedin-project-structure`; the Now board's `LOCKEDIN_DIR` names another place. Stop when the versions match. Stop before writing when the project has uncommitted work or an agent is working.

## 2. Make a branch

Create `template/update-<version>` from the project's current branch. Never apply the update directly to the default branch. If the project is not a git repo, stop and ask the owner.

## 3. Read the diff

When the old version is tagged in the template, read:

```sh
git -C <template> diff <old-version>..<new-version> -- <paths named in the manifest>
```

When the project is unversioned, use the release migration and the manifest's `migrate` and `never` lists as the boundary. Do not merge the whole template, its history, its `TASKS.md` or its README.

## 4. Apply by treatment

- **replace:** copy the named file or folder from the target release.
- **merge:** read the template and project versions, then carry the template rule across while keeping the project's rule numbers, lane names and local additions.
- **migrate:** follow the release migration step by step. Never copy a template `TASKS.md`, `SETUP.md`, task archive, strategy or feature doc over the project's.
- **never:** leave untouched. If a shared file is not listed, ask the owner instead of guessing.

Preserve every open, in-progress, blocked and parked task. Completed rows are moved, never deleted. Keep a `BACKUP: pass` awaiting REVIEW in Recent activity.

## 5. Finish the update

1. Write the new `version` into `.template-upstream.json`.
2. Run the checks under **Common commands** in the project's `AGENTS.md`.
3. Add one short line to Recent activity: version, outcome, detail link.
4. Show the owner `git diff --stat` and the active-queue diff.
5. Ask before committing. Never push, open a PR or update another project unless the owner asks.

## Batch updates

Each project gets its own branch and its own check. A dashboard may prepare several updates, but never applies a template diff directly to every default branch. Prove the update on one project first; only then repeat it.

## Report back

Return: old version → new version, files replaced, shared files reconciled, migration steps completed, checks run, open questions, and the branch name. If a required project file conflicts and the owner has not decided, stop with the conflict instead of inventing a resolution.
