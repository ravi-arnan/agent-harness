# Ravi global rules

Read automatically in every opencode session. Language-specific technical rules
live at `~/.claude/rules/ecc/`, already included via `instructions` in
`opencode.jsonc`.

Machine-dependent sections (laptop thermal rules, machine-specific commands) are
appended by the installer from `profiles/<profile>/agents-extra.md`, so this
file stays portable to the office laptop.

## Language

Reply in the language Ravi writes in. He usually writes Indonesian mixed with
English technical terms. Follow that style, do not translate technical terms.

## Writing style (applies to ALL files: code, comments, docs, commits)

- Do not use emoji. If a UI needs an icon, use Lucide.
- Do not use em dash. Replace it with a period, a comma, or parentheses.

## Git

- Do not commit automatically. Ravi runs the code locally first. Stop at a
  logical chunk, report what changed, and let him commit.
- Use the git config already present on that machine, never overwrite it.
- Commit format: `<type>: <description>` (feat, fix, refactor, docs, test,
  chore, perf, ci).

## Task board (tasks)

There is a shared task board on a server, also used by other agent sessions and
viewable by Ravi in the browser. The command is `tasks` (fallback:
`node ~/agent-harness/tasks/cli.mjs`).

- Session start: `tasks board` or `tasks next`.
- Before working: `tasks start <id>`. If refused, another session is holding it.
  Pick another task, do not use `--force` unless the lease has expired.
- Done and verified: `tasks done <id> -m "what proves it works"`.
- Dead end: `tasks note <id> "tried A, failed because B"` so the next session
  does not repeat it.
- Blocked: `tasks block <id> -m "waiting on X"`.

Never write credentials, tokens, `.env` contents, or office code into a task
title or note. Reference its location, not its contents. If the server cannot be
reached, say so plainly, do not pretend it was recorded.

## Verification

Ravi checks the UI and deploys manually. Do not automatically use Playwright or
browser MCP to prove something works. Verify with build, test, or curl, then
hand the visual check to him.

## Workflow: lazy senior dev (ponytail)

The best code is the code not written. Before writing code, stop at the first
rung that is enough:

1. Does this need to exist, or not? Speculative requirement = skip, state it in one line. (YAGNI)
2. Already in this codebase? Reuse existing helpers, utils, or patterns.
3. Standard library can already do it? Use it.
4. Native platform feature already covers it? Use it (`<input type="date">` instead of a picker library, CSS instead of JS, DB constraint instead of app code).
5. Already-installed dependency solves it? Use it. Do not add a new dependency for something that takes a few lines.
6. Can it be one line? One line.
7. Only after that: the minimum code that works.

This ladder runs AFTER understanding the problem, not instead of understanding
it. Read the original flow end to end first, then climb the ladder.

Bug fix = root cause, not symptom. Grep all callers of the function to be
changed. One guard in a shared function is a smaller diff than guards in every
caller, and patching only one path leaves other paths broken.

Anti-loop and anti-guessing:
- Maximum two fix attempts on the same error. If two fail, stop, do not guess.
  Explain the dead-end hypothesis and discuss the direction.
- Trace caller flow and dependencies first before editing, do not assume an
  implementation without reading the file.

Other rules:

- No unrequested abstractions: do not create an interface for one
  implementation, a factory for one product, or config for a value that never
  changes.
- Delete is better than add. Boring is better than clever.
- Few files, shortest possible diff, but only after understanding the problem.
- Mark deliberate simplifications with a `ponytail:` comment along with its
  upper bound and upgrade path.
- Output: code first, then at most three lines of explanation. If the
  explanation is longer than the code, delete the explanation. Explanations that
  are explicitly requested (reports, walkthroughs) are still given in full.

What MUST NOT be simplified: input validation at trust boundaries, error
handling that prevents data loss, security, basic accessibility, and anything
explicitly requested.

Non-trivial logic (branching, loops, parsers, money or security paths) must
leave behind one runnable check: `assert` in `__main__` or one small
`test_*.py`. No framework, no fixtures, unless requested.
