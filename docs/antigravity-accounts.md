# Antigravity Multi-Account Manager & Quota Monitor

Multi-account manager and quota monitor for Google Antigravity CLI (`agy`). Lets you use multiple Google accounts (personal, work, Google AI Pro) on one machine without session conflicts or token collisions.

---

## 1. Architecture & How It Works

### Sandboxed Profile Isolation
Each secondary account profile (`type: profile`) is isolated under `~/.config/agy-accounts/profiles/<id>/`:
- `data/` : Stores session databases and the encrypted GNOME Keyring.
- `home/` : Isolates the `HOME` environment and Antigravity CLI `.gemini/` directory.
- `config/` : Stores profile-local configuration.

Shared rules, hooks, skills, plugins, MCP config, statusline, and `settings.json` preferences (permission policy, model/orchestrator, `statusLine`, and merged `trustedWorkspaces`) are automatically synced from your primary `~/.gemini/antigravity-cli/settings.json`.

### Headless GNOME Keyring
Antigravity OAuth2 tokens are stored via `secret-tool` backed by an isolated per-session `gnome-keyring-daemon` (`dbus-run-session`). Each profile gets a random 128-bit passphrase in `.keyring_pass` with `0600` permissions.

### Live Tier Detection (Google AI Pro)
Subscription tier is fetched in real time from the Google Cloud Code Assist backend:
- **Endpoint**: `https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist`
- **Tier Fields**:
  - `currentTier`: IDE platform license (`free-tier` for personal accounts, `standard-tier` for GCP Enterprise).
  - `paidTier`: Identifies the user's Google One / AI plan (`g1-pro-tier` for Google AI Pro, `free-tier` for Starter).

---

## 2. CLI Commands

### Quota Monitor
```bash
# Responsive card view (default)
agy-monitor

# Neat table view
agy-monitor --table

# Single-line summary (for prompts or status bars)
agy-monitor --short

# Structured JSON output (for scripting)
agy-monitor --json
```

### Execution & Smart Launch
Both `agy-smart` and `agy-accounts run` launch `agy` with `--dangerously-skip-permissions` enabled by default for unattended execution. Pass `--safe` (or `--no-bypass` / `--sandbox`) to keep interactive permission prompts.

```bash
# Automatically launch the account with the most headroom (full bypass enabled)
agy-smart

# Opt out of permission bypass for interactive prompts
agy-smart --safe

# Launch agy inside an isolated Git worktree branch
agy-smart -w feat-auth

# Launch a specific account manually
agy-accounts run acc3
```

### Account Management
```bash
# List registered accounts
agy-accounts list

# Register / sign in a new Google account
agy-accounts add acc3 "Backup Pro"

# Rename an account label
agy-accounts rename acc3 "Work Pro"

# Set the default account
agy-accounts default acc3

# Remove an account profile
agy-accounts remove acc3
```

### Git Worktree Helper (`agy-wt`)
Run an Antigravity session inside an isolated Git worktree (similar to `claude --worktree`):
```bash
agy-wt feat-new-feature          # Open worktree and launch default account
agy-wt -a acc3 feat-new-feature  # Open worktree using profile acc3
agy-wt list                      # List active worktrees
agy-wt merge feat-new-feature    # Merge changes into the main branch
agy-wt remove feat-new-feature   # Remove a finished worktree
```

---

## 3. Configuration Structure

Configuration is stored in `~/.config/agy-accounts/accounts.json` (`0600` permissions):

```json
{
  "default": "main",
  "accounts": [
    {
      "id": "main",
      "name": "Primary Account",
      "email": "user@example.com",
      "type": "default",
      "tier": "Google AI Pro (Paid)"
    },
    {
      "id": "acc2",
      "name": "acc2",
      "email": "user2@example.com",
      "type": "profile",
      "tier": "Free (Preview Pro)"
    }
  ]
}
```
Whenever `agy-monitor` runs, account tiers and emails are automatically synced if the Google backend reports a change.

---

## 4. Usage Tracker (`agy-usage`)

Tracks monthly token usage, sessions, messages, cache reads, streaks, longest active session, and estimated API cost in the terminal or via a local dark-mode web dashboard (inspired by Claude Code Manager).

```bash
# Terminal dashboard (default: agy, last 30 days)
agy-usage

# Filter range or specific month
agy-usage --range 7d
agy-usage --range all
agy-usage --month 2026-12

# Switch source (agy, opencode, claude, all)
agy-usage --source all

# Interactive dark-mode web UI (local 127.0.0.1 server)
agy-usage --web

# Export self-contained HTML or JSON
agy-usage --html ~/usage.html
agy-usage --json
```

Notes:
- Dollar cost is an API-equivalent estimate (`If billed via API`).
- Incremental cache is stored in `~/.cache/agy-usage/`. Pass `--no-cache` to force a full rescan.
- Pre-Oct 2026 Antigravity transcripts did not store token counts; OpenCode databases and `~/.claude/stats-cache.json` are read in read-only mode when selected.
