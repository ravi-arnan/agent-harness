# Ravi global rules (Antigravity / agy harness)

This file is read automatically by the Antigravity CLI (`agy`) in every project
session. The installer assembles it from this file plus
`profiles/<profile>/gemini-extra.md`, so machine-specific rules do not travel to
another laptop.

---

## 1. Language
Reply in the language Ravi writes in (Indonesian mixed with English technical terms). Follow that style and do not translate technical terms.

---

## 2. Writing and output style
- **No emoji**. If a UI needs an icon, use Lucide.
- **No em dash**. Use a period, a comma, or parentheses instead.
- Text output stays concise, direct, and focused on efficiency.

---

## 3. Git workflow
- **Do not commit automatically**. Let Ravi run and test the code manually first.
- Stop at a logical chunk, report what changed, and let him commit.
- Use the git config already present on that machine, never overwrite it.
- Commit format: `<type>: <description>` (`feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`).

---

## 4. Verification first
- Always test and verify code with the build tool, unit tests, a linter, or `curl` before declaring a task done.
- Ravi checks the UI and deploys manually. Do not automatically use browser automation (Playwright/MCP) unless explicitly asked. Verify logic with tests or curl, then hand the visual check to him.

---

## 5. Engineering philosophy: lazy senior dev (YAGNI and simplicity)
The best code is the code you do not have to write. Before writing new code, evaluate:
1. **YAGNI (You Aren't Gonna Need It)**: speculative needs get skipped.
2. **Reuse**: reuse the helper, utility, or pattern already in the codebase.
3. **Standard library first**: prefer the stdlib before adding a library or dependency.
4. **Native platform**: use the platform's own feature (`<input type="date">`, native CSS, a DB constraint) over a heavy JS library.

---

## 6. Reasoning discipline and anti-loop (stable and balanced)
In place of slow, loop-prone external sequential thinking, use a measured reasoning flow:
1. **Trace before edit**: read the target file and understand the caller flow or dependencies before changing code. Never assume an implementation without reading the actual file.
2. **Minimal blast radius**: design the smallest change that fixes the root cause, not a patch over the symptom. Avoid refactors outside the task scope.
3. **Circuit breaker (two attempts maximum)**: if a bug fix or error recovery fails twice in a row, STOP. Do not make a third speculative guess. Step back, read the error log, and discuss the next option with Ravi before trying again.
4. **Binary verification**: a solution is done only when it passes an objective check (unit test, clean build or linter, or a valid curl).

---

## 7. Context: lazy load, do not read everything up front

The context router is at `~/.config/opencode/router.md`. It is the same for every
harness: per-stack rules live in `~/.claude/rules/ecc/<stack>/` and are Read only
when the task touches that stack. Files in that folder carry `paths:` frontmatter
(globs), so use it to confirm the choice is right.

Short checklist:

- Before writing or changing code: `common/coding-style.md` plus the relevant stack file.
- Testing or TDD task: `common/testing.md`.
- Touching auth, user input, DB queries, filesystem, external APIs, money: `common/security.md`.
- Before commit or PR: `common/git-workflow.md` plus `common/code-review.md`.
- New feature or large refactor: `common/development-workflow.md`.

---

## 8. Skills

Skills are shared across harnesses, not copied. The full set lives in
`~/.claude/skills` (ECC) and `~/.config/opencode/skills`, and is registered to
Antigravity through `~/.gemini/config/skills.json` with `include_only` so only the
relevant ones load.

Use the TDD workflow, code review, Architecture Decision Records, Grilling, and
Spec Mining when the task calls for them.

---

## 9. Task board (tasks)

There is a shared task board on a server, used by other agent sessions and by the
browser. The command is `tasks` (fallback: `node ~/agent-harness/tasks/cli.mjs`).

- Session start: `tasks board` or `tasks next`.
- Before working: `tasks start <id>`. Refused means another session holds it.
  Take another, do not `--force` unless the lease has expired.
- Done and verified: `tasks done <id> -m "what proves it works"`.
- Dead end: `tasks note <id> "tried A, failed because B"`.
- Blocked: `tasks block <id> -m "waiting on X"`.

Never write credentials, tokens, `.env` contents, or office code into a task title
or note. If the server cannot be reached, say so plainly, do not pretend it was
recorded.
