---
description: Create an isolated git worktree, Claude --worktree style, for parallel work without file collisions
---

Create a new git worktree, `claude --worktree` style, so two opencode instances can
run in parallel on different branches without colliding (see
`reference_shared_worktree_collision.md`).

Input: $ARGUMENTS is the branch or worktree name, for example
`/worktree feat/job-filter` or `/worktree fix/bug-123`. If it is empty, ask with the
`question` tool: header="worktree", question="Branch or worktree name? (for example feat/feature-name)".

Steps:
1. Run `git status 2>&1 | head -n 20` and `git worktree list 2>&1 | head -n 20` to find the repo root and existing worktrees. If this is not a git repo, stop and say so.
2. Decide the worktree path: `../<repo>-<branch-sanitized>` next to the repo (repo `job` plus branch `feat/filter` becomes `../job-feat-filter`). Sanitize `/` to `-`. If the path already exists, say so and give `opencode <path>`.
3. Run `git worktree add <path> -b <branch>` (if the branch already exists, use `git worktree add <path> <branch>` without `-b`). Prefix with `nice -n 19` to spare the CPU. Show the output.
4. On success, give the parallel instructions:
   ```
   Worktree ready: <path> (branch <branch>)
   Run in parallel:
   - Terminal 1: opencode <path>
   - Terminal 2: opencode .  (original repo)
   Remove later: git worktree remove <path> && git branch -d <branch>
   ```
   Do not launch opencode yourself, only create the worktree. Keep replies concise.
