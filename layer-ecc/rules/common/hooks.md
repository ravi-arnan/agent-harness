---
paths:
  - "**/*"
---
# Hooks

> This file is the baseline every language pack extends with
> `[common/hooks.md](../common/hooks.md)`.

Hooks are the deterministic layer: they run whether or not the model remembers a
rule. Use them for anything that must happen on every edit.

## Where hooks are configured, per runtime

| Runtime | Location | Notes |
|---|---|---|
| Claude Code | `~/.claude/settings.json` (`hooks`) | `PostToolUse`, `PreToolUse`, `SessionStart`, `Stop` |
| opencode | `opencode.jsonc` (`hooks` / plugin dir) | JS plugin modules under `~/.config/opencode/plugin` |
| Hermes | `~/.hermes/config.yaml` (`hooks:`) & `~/.hermes/hooks/` | `pre_tool_call` / `post_tool_call` shell hooks in `config.yaml`; gateway lifecycle hooks (`HOOK.yaml` + `handler.py`) in `hooks/` |

A rule that says "always run the formatter" without a hook entry is a wish, not a
rule. If the runtime has no hook for the event, say so instead of pretending.

## The post-edit contract

After any file edit, in this order:

1. **Format** the touched file only, never the whole tree.
2. **Lint** the touched file. Report new findings only, do not dump the backlog.
3. **Type check** when the language has a checker and the change touches a public
   signature.
4. **Fail loudly** on a non-zero exit. A silent formatter is worse than none.

Keep total post-edit time under about two seconds. If a checker is slower than
that, run it on save-on-demand or in CI instead of on every edit.

## Pre-edit and pre-commit guards

Worth blocking:

- Writing a file outside the workspace root.
- Writing `.env`, credential stores, or key material.
- `git commit` or `git push` when the user has not asked for it (their rule, not
  yours).
- Destructive shell patterns (`rm -rf /`, force push to a shared branch).

Not worth blocking: formatting differences, import order, comment style. Those
are auto-fixed, not argued about.

## What belongs in a hook, and what does not

In a hook (mechanical, deterministic):

- Formatters, linters, type checkers.
- Secret scanning on staged files.
- Commit message format validation.
- Session start and end bookkeeping.

Not in a hook (needs judgment):

- "Review this for quality."
- "Decide if this abstraction is warranted."
- Anything that would need to read more than the edited file to answer.

If a check needs judgment, it is a rule for the agent, not a hook.

## Failure policy

- A hook that fails must surface a message the agent can act on: file, line,
  rule, and the fix.
- A hook must never rewrite unrelated files. Format only what changed.
- A hook must be safe to run twice.
- A broken hook is worse than a missing one. Disable it rather than leave it
  failing silently.

## Anti-patterns

- Running the full test suite on every edit.
- Auto-committing from a hook.
- Formatters with no pinned version, so output drifts between machines.
- Hooks that mutate git state (stash, checkout, reset).
- Hooks that need network access to succeed.
