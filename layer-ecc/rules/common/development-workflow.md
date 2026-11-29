# Development Workflow

> This file extends [common/git-workflow.md](./git-workflow.md) with the full feature development process that happens before git operations.

The Feature Implementation Workflow describes the development pipeline: research, planning, TDD, code review, and then committing to git.

## Size Gate

Pick the path that fits the change instead of running full ceremony on every edit:

- **Small fix or single-concern change**: trace the flow end to end, follow the `ponytail` ladder (smallest diff, reuse existing code), and verify with a test, build, or `curl`. Skip PRD, architecture doc, and multi-phase planning.
- **Multi-file feature or architectural change**: run the full Feature Implementation Workflow below.

## Feature Implementation Workflow

0. **Research & Reuse** _(mandatory before any new implementation)_
   - **GitHub code search first:** Run `gh search repos` and `gh search code` to find existing implementations, templates, and patterns before writing anything new.
   - **Library docs second:** Use Context7 or primary vendor docs to confirm API behavior, package usage, and version-specific details before implementing.
   - **Broader web search only when the first two are insufficient:** Use Exa if configured; otherwise fall back to the runtime's web search tool.
   - **Check package registries:** Search npm, PyPI, crates.io, and other registries before writing utility code. Prefer battle-tested libraries over hand-rolled solutions.
   - **Search for adaptable implementations:** Look for open-source projects that solve 80%+ of the problem and can be forked, ported, or wrapped.
   - Prefer adopting or porting a proven approach over writing net-new code when it meets the requirement.

1. **Plan First**
   - Use **planner** (Claude Code) or the runtime subagent equivalent (see [agents.md](./agents.md)) to create an implementation plan
   - Generate planning docs proportional to scope (PRD, architecture, task list) before coding
   - Identify dependencies and risks
   - Break down into phases

2. **TDD Approach**
   - Use **tdd-guide** (Claude Code) or follow [testing.md](./testing.md) directly
   - Write tests first (RED)
   - Implement to pass tests (GREEN)
   - Refactor (IMPROVE)
   - Verify 80%+ coverage on new modules and critical paths

3. **Code Review**
   - Use **code-reviewer** (Claude Code) or a fresh review subagent immediately after writing code
   - Address CRITICAL and HIGH issues
   - Fix MEDIUM issues when possible

4. **Commit & Push**
   - Detailed commit messages
   - Follow conventional commits format
   - See [git-workflow.md](./git-workflow.md) for commit message format and PR process

5. **Pre-Review Checks**
   - Verify all automated checks (CI/CD) are passing
   - Resolve any merge conflicts
   - Ensure branch is up to date with target branch
   - Only request review after these checks pass
