# Context router (lazy load)

This file is the only global rule that is always injected. Everything else is
Read on demand under the conditions below. Do not read it all at session start.

Personal rules plus ponytail already live in AGENTS.md (auto-loaded), so they are
not repeated here.

## Task board (check at session start)

If the `tasks` CLI is available, look at the board before starting work:
`tasks board`, then claim with `tasks start <id>` so other sessions know. Close
with `tasks done <id>` after verification, not before. The full flow is in the
`tasks` skill. If the server cannot be reached, report that plainly and do not
claim you recorded anything. Never write credentials or office data into a task
title or note.

## Per-stack technical rules

All rules live in `~/.claude/rules/ecc/<stack>/`. Before writing code, Read the
file that matches the task's stack. Every file has `paths:` frontmatter (globs) so
you can confirm the choice is right.

Stacks Ravi uses most:

| Stack | Folder |
|---|---|
| Python, FastAPI | `~/.claude/rules/ecc/python/` |
| TypeScript, JS | `~/.claude/rules/ecc/typescript/` |
| React, Next.js | `~/.claude/rules/ecc/react/` |
| Flutter, Dart | `~/.claude/rules/ecc/dart/` |
| Go | `~/.claude/rules/ecc/golang/` |
| Rust | `~/.claude/rules/ecc/rust/` |

Other stacks: `ls ~/.claude/rules/ecc/` (angular, vue, kotlin, java, swift, php,
ruby, cpp, csharp, nuxt, web, plus `common/` as the baseline).

## Checklist (load on demand)

- Before writing or changing code: `common/coding-style.md` plus the stack file above.
- Testing or TDD task: `common/testing.md`.
- Touching auth, user input, DB queries, filesystem, external APIs, money: `common/security.md`.
- Before commit or PR: `common/git-workflow.md` plus `common/code-review.md`.
- New feature or large refactor: `common/development-workflow.md`.
- If an `orch-*` skill is in play, follow its flow first; the checklist above is supplementary.

## Memory (on demand, not injected)

- `~/.claude/projects/-home-ravi-Projects/memory/MEMORY.md` is the index of
  preferences and project status (it keeps growing, never inject it whole).
  Read or grep it at session start when the task needs user or project context.
  Check the existing file before writing a new memory, do not duplicate. Never
  write secrets, tokens, or PII.
- Second brain `~/Projects/secondbrain/INDEX.md`: read on demand if the file
  exists. If it is absent (not restored on this machine), skip it.

## Per-repo rules

`CLAUDE.md` and `.claude/rules/*.md` in the working folder still apply when
present (they are injected automatically, no need to open them manually).
