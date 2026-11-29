---
paths:
  - "**/*.ts"
  - "**/*.tsx"
  - "**/*.js"
  - "**/*.jsx"
---
# TypeScript/JavaScript Testing

> This file extends [common/testing.md](../common/testing.md) with TypeScript/JavaScript specific content.

## E2E Testing

When E2E browser tests are explicitly requested (or running in CI), use **Playwright** for critical user flows. Do not launch browser automation unprompted for routine local verification; prefer unit/integration tests, build checks, or `curl` and hand visual checks to the user.

## Agent Support

- **e2e-runner** (Claude Code only; see [common/agents.md](../common/agents.md)) - Playwright E2E testing specialist
