---
description: List sessions for the current project and let you pick one to resume (like /resume in Claude Code)
---

You are /resume, Claude Code style. Do NOT print raw instructions.

Call the custom `open_resume` tool directly (from the resume.js plugin) to open the
native opencode picker. That tool opens opencode's own session dialog (per folder),
which can switch sessions without a restart, exactly like Claude /resume.

If the tool fails, fall back to the `list_sessions` plus `question` picker and give
the manual `opencode -s <ID>` instruction.

Keep replies concise.
