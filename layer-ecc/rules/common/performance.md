---
paths:
  - "**/*"
---
# Performance

> This file is the baseline every language pack extends with
> `[common/performance.md](../common/performance.md)`.

## Measure Before You Optimize

No performance change without a number.

1. State the metric: p50, p95, throughput, memory, bundle size, query count.
2. Measure the current value, in the environment that matters.
3. Change one thing.
4. Measure again. Keep it only if the number moved.

An optimization with no before and after is a guess, and guesses add complexity
that has to be paid for later.

## Where time actually goes

Check in this order. The earlier items are usually the cause:

1. **Round trips.** N+1 queries, a request per item, chatty service calls.
2. **Payload size.** Fetching columns or fields nobody reads.
3. **Missing index** on a filtered or joined column.
4. **Unbounded work.** No pagination, no limit, a loop over a growing table.
5. **Repeated computation.** The same expensive value built per request.
6. **Blocking on a slow dependency.** A synchronous call in a hot path.
7. Algorithm or data structure. Rarely first, worth checking before rewriting.

## Query discipline

- Every user-facing list endpoint has a limit and a stable sort order.
- Batch related reads. If you loop and query, you have a bug waiting for load.
- Select the columns you need. `SELECT *` on a join is a smell.
- Index what you filter and sort on. Verify with the query plan, not intuition.
- Paginate with a key, not `OFFSET`, once the table is large.

## Caching

Cache last, and only with an invalidation story.

- Cache at one layer. Two layers of cache is two sources of stale data.
- Every cache entry needs a TTL or an explicit invalidation trigger.
- Never cache per-user data in a shared key.
- Do not cache to hide a slow query. Fix the query, then decide if a cache is
  still worth it.

## Front-end budget

- Ship less JavaScript before making the existing JavaScript faster.
- Images: correct dimensions, modern format, lazy below the fold.
- Measure with the real network profile, not localhost.
- Watch layout shift and interaction latency, not only load time.
- A dependency that saves ten lines but adds 40 KB is a net loss.

## Concurrency and parallelism

- Parallelize independent I/O, never dependent I/O.
- Bound every pool and every queue. Unbounded concurrency is a self-inflicted
  outage under load.
- Prefer a worker or a job queue over a longer request timeout.
- Do not trade correctness for speed: no unlocked read-modify-write in a hot path.

## What not to do

- Do not add a cache, a queue, or a background worker to a path that has not been
  measured.
- Do not micro-optimize code that runs once per process.
- Do not rewrite in another language before profiling the current one.
- Do not benchmark in debug mode and call it a result.

## Reporting

When you claim a speedup, give the number, the environment, and the method. If you
could not measure it, say so instead of asserting it.
