# SETUP — who runs each role

Every person runs this project with different tools. This file records which coding agent and which model run each role in **this** repo. Apart from the sub-agent files below, it is the only place a model or agent is named; every other doc says "the UI role" or "the BACKEND role" and reads the details from here.

**Confirmed by:** [FILL: `git config user.name`], [FILL: YYYY-MM-DD]

Rule 0 in [`AGENTS.md`](AGENTS.md) runs the setup interview with the [`grilling`](.claude/skills/grilling/SKILL.md) skill whenever a cell below says `[FILL`, the person at the keyboard is not the one in **Confirmed by**, or the work needs a role that is not listed here.

## How a role starts

Every task in [`TASKS.md`](TASKS.md) runs in a **fresh agent**, started from the main thread with the agent, model and effort in the role's row below. In **T3 Code**, use `delegate_task`; you are in T3 Code whenever you can reach that tool, even as opencode or Claude Code (Rule 7 says how to find it). In any other tool, use its sub-agent feature with one file per role (below). The **switch command** is only for when the main thread can't start that agent or model itself. The brief and the limits are Rule 7 in [`AGENTS.md`](AGENTS.md).

**Outside T3 Code only:** a sub-agent runs on the main thread's model unless its own file names one. For each role that runs in Claude Code or opencode, create a file named after the role in lowercase, with the model and effort from the tables below. Change both when a model changes; this file wins if they differ. T3 Code users skip this.

`.claude/agents/backend.md` (Claude Code):

```md
---
name: backend
description: "Builds one BACKEND task from a brief."
model: <Model ID>
effort: <Effort>
---

Follow the brief you are given and AGENTS.md.
```

`.opencode/agents/backend.md` (opencode):

```md
---
description: "Builds one BACKEND task from a brief."
mode: subagent
model: <Model ID>#<Effort>
---

Follow the brief you are given and AGENTS.md.
```

Leave out the effort where a role has none.

## Required roles

| Role | Job | Agent | Model ID | Effort | Switch command |
|---|---|---|---|---|---|
| **UI** | Frontier model. What a user sees and touches. | [FILL: e.g. Claude Code] | [FILL: e.g. `claude-opus-5-5`] | [FILL: e.g. high] | [FILL: e.g. `/model claude-opus-5-5`] |
| **BACKEND** | Cheap model. Data, infrastructure, scripts, config. | [FILL: e.g. opencode] | [FILL: e.g. `ollama-cloud/minimax-m3`] | [FILL: e.g. — ] | [FILL: e.g. `opencode -m ollama-cloud/minimax-m3`] |

What each role owns, file by file, is the **Lanes** table in [`AGENTS.md`](AGENTS.md). One person with one agent can put the same agent and model in both rows; the lanes still stay separate.

## Review roles

Used by Rule 9 in [`AGENTS.md`](AGENTS.md). They own no files and have no task rows.

| Role | Job | Agent | Model ID | Effort | Switch command |
|---|---|---|---|---|---|
| **REVIEW** | A fresh check of a finished code task. Reads, runs checks, returns a verdict; edits nothing. A different model from the builder where you have one. | [FILL: e.g. Claude Code] | [FILL: e.g. `claude-sonnet-5-5`] | [FILL: e.g. high] | [FILL: e.g. `/model claude-sonnet-5-5`] |
| **BACKUP** | Stands in for REVIEW only when REVIEW can't be reached. Same brief; edits nothing. REVIEW rechecks its pass later. A different model from the builder. No backup: write `_none_` in the four cells to the right. | [FILL: e.g. opencode] | [FILL: e.g. `ollama-cloud/glm-5.3`] | [FILL: e.g. max] | [FILL: e.g. `opencode -m ollama-cloud/glm-5.3`] |
| **ESCALATE** | One fix attempt after a second `block`. Your strongest model; if it already builds the lane, a fresh session at higher effort. | [FILL: e.g. Claude Code] | [FILL: e.g. `claude-opus-5-5`] | [FILL: e.g. xhigh] | [FILL: e.g. `/model claude-opus-5-5`] |

## Extra roles

_none_

Any work that is not UI, BACKEND or OWNER needs its own role here **before** any agent does it. There is no fallback: a caption is not BACKEND work just because BACKEND is free. Example of a filled row:

| Role | Owns | Must-use skill | Agent | Model ID | Effort | Switch command |
|---|---|---|---|---|---|---|
| **CAPTION** | Captions, cover lines, posts, on-screen words | `<copy-skill>` | opencode | `ollama-cloud/minimax-m3` | — | `opencode -m ollama-cloud/minimax-m3` |

A role name is one uppercase word. Its tasks are numbered like any lane (`CAPTION1`, `CAPTION2`, …), and Rule 1 looks up its row to know which agent and model to start.
