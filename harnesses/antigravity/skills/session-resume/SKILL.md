---
name: session-resume
description: Use when the user types /resume or asks to resume an older conversation session from OpenCode or Antigravity (AGY) in the current active directory.
---

# Session resume workflow (OpenCode and AGY)

This workflow loads and lists previous sessions that ran in the current active
directory, from **OpenCode** or **Antigravity (AGY)**, each with a clear source label.

---

## Execution steps:

1. **Get the active directory (CWD)**:
   - Resolve the current working directory path (for example `~` or `~/Projects/project-name`).

2. **Query OpenCode sessions**:
   - Run a SQLite query against `~/.local/share/opencode/opencode-stable.db`:
     ```sql
     SELECT id, title, directory, datetime(time_created/1000, 'unixepoch', 'localtime') as created
     FROM session
     WHERE directory = '<CWD>' OR directory = '<CWD>/'
     ORDER BY time_created DESC LIMIT 15;
     ```

3. **Format and display the sessions**:
   - Label the source clearly: `[OpenCode]` for sessions from the OpenCode DB, `[AGY]` for Antigravity sessions.
   - Present the list as a table or as selectable options.

4. **Use the interactive tool (`ask_question`)**:
   - Show the discovered sessions so the user can pick which one to continue.

5. **Load the session context**:
   - Once the user picks a session ID:
     - For an OpenCode session: read the text history from the `part` and `message` tables in `opencode-stable.db`.
     - Present a summary of the last known status (handoff summary).
     - Continue the work directly.
