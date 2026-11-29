---
name: monitor
description: Use when the user types /monitor or asks to watch quota status, model usage limits, and refresh countdowns for every Google account (multi-account) registered in the Antigravity CLI.
---

# Google accounts and quota monitor

This workflow monitors model usage quota (Gemini models, Claude and GPT models) and
the refresh time for every Google account registered in Antigravity.

---

## Execution procedure:

1. **Run the monitor**:
   Run this in the terminal:
   ```bash
   agy-monitor
   ```
   Alternative formats:
   - Neat table: `agy-monitor --table`
   - One-line summary (prompt or status bar): `agy-monitor --short`
   - Structured data: `agy-monitor --json`

2. **Quick commands and automation**:
   - Launch agy on the account with the most headroom: `agy-smart` (or `agy-accounts run auto`)
   - Rename an account label: `agy-accounts rename <id> <new-name>`
   - Change the default account: `agy-accounts default <id>`
   - Open an isolated worktree: `agy-wt <branch>` or `agy-wt -a <id> <branch>`

3. **Analyze the quota output**:
   - Show the quota recap table for all accounts (Gemini 5-hour limit, weekly limit, Claude/GPT limit, and refresh countdown).
   - Report which account currently has the most headroom (the recommended account).
   - If an account is not logged in, remind the user to run `agy-accounts add <id>` or `agy-accounts login <id>`.
