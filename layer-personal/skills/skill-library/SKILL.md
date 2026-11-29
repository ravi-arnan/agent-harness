---
name: skill-library
description: Router for LIBRARY skills that are not loaded daily. Use when a task needs wrangler, cloudflare, kubernetes, diagram, video-use, book-to-skill, or other heavy skills moved to ~/.claude/skills-library. Search the library first before assuming a skill is missing.
---

# Skill Library Router

LIBRARY skills are moved to `~/.claude/skills-library` to save tokens. DAILY stays
at 17 skills in `~/.claude/skills`.

## When to use this router
- The user asks for wrangler, cloudflare, kubernetes, diagram, hallmark, video, e2e, perf, santa, rules-distill
- The skill is not found in `opencode debug skill` but is present in `ls ~/.claude/skills-library`

## How to use it
```bash
ls ~/.claude/skills-library  # see the 31 library skills
cat ~/.claude/skills-library/wrangler/SKILL.md  # read on demand
# or move one back for the day: mv ~/.claude/skills-library/wrangler ~/.claude/skills/
```

## LIBRARY list (31)
ai-regression-testing, book-to-skill, cloudflare, cloudflare-email-service, config-gc, continuous-learning-v2, council, delivery-gate, diagram-design, durable-objects, e2e-testing, eval-harness, hallmark, kubernetes-patterns, modern-web-guidance, plan-canvas, plankton-code-quality, production-audit, repo-scan, rules-distill, sandbox-sdk, santa-method, skill-scout, skill-stocktake, supabase, team-agent-orchestration, vercel, video-use, web-perf, workers-best-practices, wrangler

## DAILY set (37 skills)
accessibility, agent-introspection-debugging, agent-self-evaluation, agent-sort, agents-sdk, architecture-decision-records, browser-qa, ck, click-path-audit, codebase-onboarding, code-tour, context-budget, error-handling, git-workflow, graphify, grilling, growth-log, hookify-rules, inherit-legacy-style, intent-driven-development, iterative-retrieval, loop-design-check, orch-*, postgres-patterns, react-*, security-review, tdd-workflow, verification-loop, and so on (37 total)
