# Task history — bounded active queue, numbered archives

`TASKS.md` is the active-work file: **Now**, **Parked**, and bounded **Recent activity**. Completed rows and older activity live here. Archives are rotated by file size, never by month.

## Limits

- After every write to `TASKS.md`, if it exceeds **24 KB or 250 lines**, move the oldest eligible **Recent activity** entries to the current archive until it is below both limits.
- The current archive is the newest numbered file. Create `001.md` for the first archived entry; once a file reaches **128 KB**, create the next number (`002.md`, then `003.md`) for subsequent entries. Never append to an archive already at or above 128 KB.
- Never archive open (`[ ]`), in-progress (`[~]`), blocked (`[!]`), or parked rows to satisfy the active-file limit. If active work alone exceeds either limit, leave it unchanged and tell the owner.
- A `BACKUP: pass` entry awaiting its REVIEW recheck is not eligible for pruning. Once that recheck is logged, both entries are eligible.
- Archives are read only for a dependency or history lookup, not loaded at every session start.

## Closing and pruning

1. Mark the completed row `[x]`, append `— done YYYY-MM-DD`, and move the whole row, including any continuation lines, to **Completed tasks** in the current archive.
2. Add one short line to **Recent activity**: `YYYY-MM-DD <ID> <LANE>: <outcome>; <detail doc or commit>`. Keep reports, measurements, and review detail in the linked feature doc or review record, not in nested activity bullets.
3. If `TASKS.md` exceeds either active-file limit, move the oldest eligible activity entries, including any legacy continuation lines, to **Activity** in the current archive. Preserve chronological order.
4. Record each archive's date range in the index below when it is created and when it fills.

A task ID in `Needs` is satisfied when its row is `[x]` in any numbered archive. IDs are never reused.

## Archive format

```md
# Task history 001

## Completed tasks

- [x] **BACKEND1** · BACKEND · <task> · Needs: — · Done when: <check> — done YYYY-MM-DD

## Activity

- YYYY-MM-DD BACKEND1 BACKEND: <outcome>; <detail doc or commit>.
```

## Index

| File | Date range |
|---|---|
| [`001.md`](001.md) | Template history through 2026-12-07 |
