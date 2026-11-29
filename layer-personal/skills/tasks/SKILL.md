---
name: tasks
description: Shared task board with claims and leases. Use at session start (check what other sessions are working on), when picking up a task, when finding new work, when blocked, and when finishing work. Also use when several agent sessions run at once and must not collide.
---

# Task board (tasks)

This board lives on a server, not in a local file. Its purpose is to let several
agent sessions and a browser work from one list without doing the same thing twice.

The command is `tasks` when it is on PATH. Otherwise:
`node ~/agent-harness/tasks/cli.mjs`.

## What every session must do

1. **At session start**, look at the board before starting anything:
   `tasks board`, or `tasks next` to be handed the most worthwhile item.
   The board shows which tasks other sessions currently hold.
2. **Before starting work** on a task, claim it first:
   `tasks start <id>`, or `tasks start` to take the one `next` recommends.
   Without a claim, other sessions do not know you are on it.
3. **When done and verified**, close it:
   `tasks done <id> -m "what proves it works"`.
   Do not close before verification. Closing is a claim, not evidence.

## When a claim is refused

A refused `tasks start` means another session holds the task, and the message says
who and for how long. That is not an error, it is an answer. Pick another task.
Do **not** use `--force` unless the lease has expired (the board shows
`lease EXPIRED`) or you know that session is dead.

## While working

- Long run: `tasks heartbeat <id>` so the lease does not expire mid-flight.
- Dead end: `tasks note <id> "tried A, failed because B"`. This is what saves the
  next session from repeating the same mistake. Same idea as the "What Did NOT
  Work" section of HANDOFF.
- Blocked on something outside your control: `tasks block <id> -m "waiting on X"`.
  A blocked task stays yours, so no other session takes it.
- Stopping mid-way: `tasks release <id> -m "why"` so it goes back to the queue.

## Finding new work

`tasks add` is allowed, but:

- Always pass `--project` so the board can be filtered.
- `--priority high` only for genuinely urgent items. If everything is high,
  priority means nothing.
- For work **you** found rather than Ravi asking for it, propose it to him before
  putting it on the board, unless he asked you to record everything. A board full
  of agent suggestions stops being trusted.

## What must never go on the board

Never write credentials, tokens, `.env` contents, personal data, or office code
fragments into a task title or note. This board lives on a server that can be
opened from the office laptop, and any session can read it. If you need to refer
to something sensitive, write its location, not its content.

## When the server cannot be reached

The CLI will say it cannot reach the server and exit with code 2. Do **not**
pretend the task was recorded or closed. Report it plainly to Ravi, and continue
the work without coordination if you must. Do not write it "for later" into some
other file to look tidy.

## What the human does

The same board opens in a browser: todo, doing, blocked, done columns, drag and
drop, updating live when another session changes anything. Ravi uses it to see
what is in progress without having to ask.
