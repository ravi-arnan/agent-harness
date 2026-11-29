---
paths:
  - "**/*"
---
# Patterns

> This file is the baseline every language pack extends with
> `[common/patterns.md](../common/patterns.md)`.

Language files add syntax and idioms. This file covers the structure that holds in
any language.

## Dependency Direction

Dependencies point inward, toward the domain:

```
UI / transport  ->  application / services  ->  domain  ->  infrastructure
```

- Domain code must not import transport, database, or framework modules.
- Infrastructure implements interfaces the domain declares, not the reverse.
- If you cannot test a function without a database or an HTTP server, the
  dependency is pointing the wrong way.

## Boundaries and Adapters

Put a thin adapter at every external edge: HTTP handlers, queue consumers, CLI
commands, cron entries. The adapter validates, converts, and delegates. Business
rules live behind it.

```text
handler(input)   -> validate -> map to domain call -> return mapped response
service(domain)  -> no knowledge of HTTP, SQL, or the wire format
```

## Error Model

Pick one model per codebase and keep it:

- **Exceptions** for exceptional conditions, never for control flow.
- **Result / Either** for expected failures the caller must handle.
- **Sentinel return** only for lookup misses (`None`, `nil`, `null`), never for errors.

Rules that hold in both models:

- Add context when propagating (`wrap`, `%w`, `cause`, `from`).
- Never swallow. If you catch, either handle, log with context, or rethrow.
- Separate user-facing messages from diagnostic detail.
- A failure that loses data must be loud, not a warning in a log nobody reads.

## Validation at the Boundary

Validate once, at the edge, then trust the types inside:

1. Parse untrusted input into a typed value (schema, struct, record).
2. Reject early with a specific message.
3. Pass the typed value inward. No re-checking deep in the stack.

## Idempotency and Retries

- Any operation that may be retried must be idempotent or carry a dedupe key.
- Write paths that touch money, email, or webhooks need an explicit
  idempotency strategy, not an implicit one.
- Retry with backoff only on transient classes (timeout, 429, 5xx). Never retry
  4xx validation failures.
- Bound every retry loop. Unbounded retries are an outage generator.

## State and Concurrency

- Prefer immutable values. Mutate at the smallest possible scope when you must.
- Shared mutable state needs one owner. If two components write the same field,
  the design is wrong.
- Any async boundary is a race candidate. Read, decide, and write in one place,
  or use a compare-and-set.

## Data Access

- Parameterized queries only. No string interpolation into SQL.
- Every list endpoint paginates. No unbounded `SELECT *` on a user-facing path.
- Batch instead of looping queries (avoid N+1).
- Transactions wrap a unit of work, not a UI interaction.
- Migrations are forward-only and reviewed like code.

## Configuration

- Config comes from the environment or a config file, never from constants that
  change per deployment.
- Fail fast at startup on missing required config. Do not defer the failure to
  the first request.
- No secrets in code, tests, fixtures, or logs.

## Observability

- Log at boundaries with a request or correlation id.
- Structured logs over string concatenation.
- Log the decision and the outcome, not every line executed.
- Never log credentials, tokens, cookies, or full PII payloads.

## Naming and Layout

Follow the stack file for identifier conventions. Structure rules that apply
everywhere:

- Organize by feature or domain, not by technical type.
- One reason to change per module.
- Public surface small; internals private by default.
- If a module needs a paragraph to explain its responsibility, split it.

## Testing Shape

- Unit tests cover logic with no I/O.
- Integration tests cover the adapter to the real boundary (database, HTTP).
- One end-to-end test per critical user flow is enough. Do not mirror the whole
  suite in E2E.
- A bug fix ships with a test that fails before the fix.

## What Not to Abstract

- No interface with a single implementation unless a test seam or a second
  implementation is already planned.
- No factory for a single product.
- No config key for a value that never changes.
- No generic base class shared by two unrelated features.

Repetition is cheaper than the wrong abstraction. Extract on the third copy, not
the second.
