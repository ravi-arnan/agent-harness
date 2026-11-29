---
name: checkpoint
description: Use when the user types /checkpoint or asks to save current work status as a handoff into HANDOFF.md at the current project root.
---

# Checkpoint and auto-handoff workflow

This workflow creates or updates `HANDOFF.md` at the current project root so work
status is recorded deterministically and can be resumed at any time.

---

## Execution steps:

1. **Check git status and changes**:
   - Run `git status -s` and `git diff --stat` to identify files that were created or modified.

2. **Create or update `HANDOFF.md`**:
   - Write `HANDOFF.md` at the project root with this balanced structure:

```markdown
# Project Handoff Status

- **Date and time**: YYYY-MM-DD HH:MM
- **Branch**: <branch name>

## Last Status
- <summary of what was just completed>

## Files Changed
- `<file1>`
- `<file2>`

## Next Action
- <one concrete sentence on what to do next>
```

3. **Record it on the task board** (when the `tasks` CLI is available):
   - If this work belongs to a task, add a note so the handoff traces back to it:
     `tasks note <id> "checkpoint: <summary>"`
   - If you claimed a task and have not finished it, do not close it. Use
     `tasks release <id> -m "checkpoint, continuing later"` so other sessions know
     it is free, or leave the lease running if you are continuing.
   - If `tasks` is missing or the server cannot be reached, continue anyway and say
     so in the report. Do not claim it was recorded.

4. **Report to the user**:
   - Show a two-line summary that `HANDOFF.md` was updated.
