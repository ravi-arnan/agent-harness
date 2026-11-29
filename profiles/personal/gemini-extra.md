
---

## 10. Handling the `resume` / `/resume` command (resume an OpenCode or AGY session)
When the user types `resume`, `/resume`, or asks to continue a session:
1. Query SQLite at `~/.local/share/opencode/opencode-stable.db` and check Antigravity (`agy`) sessions for the current working directory (`CWD`).
2. Show an interactive `ask_question` menu listing the sessions with a clear marker (`[OpenCode]` vs `[AGY]`), the session title, and when it was created.
3. Once the user picks a session:
   - Load that session's text, prompt, and output history.
   - Present a handoff summary of the selected session.
   - Continue the interaction as if the conversation were inside that session.

---

## 11. Handling the `checkpoint` / `/checkpoint` command (auto handoff)
When the user types `checkpoint`, `/checkpoint`, or asks to save progress:
1. Run `git status -s` to see which files changed.
2. Write or update `HANDOFF.md` in the project root with the date, the list of changed files, the last status, and one sentence of *Next Action*.
3. Report briefly that the checkpoint was saved.

---

## 12. Thermal guard and balance (laptop temperature protection)
This laptop overheats easily (the CPU often reaches 90%).
- Whenever running a heavy build, test, or encoding command (`npm run build`, `next dev`, `pytest`, `cargo build`, `ffmpeg`), wrap it in a balanced way with:
  `nice -n 19 <command>`
- For **Next.js dev**, always use `next dev --webpack` (Turbopack frequently crashes).

---

## 13. Social media caption standard (Threads, LinkedIn, X, Instagram)
When Ravi asks for a social media caption (about coding, open source, or a project):
- **Language**: Use casual, direct English that anyone can follow. Avoid stiff jargon or convoluted phrasing.
- **Length limits**:
  - **Threads**: Must stay under 500 characters (including spaces and line breaks) so it fits in one post without truncation.
  - **LinkedIn / X**: Short and tight (under 1,000 characters), no rambling.
- **Tone (honest and direct)**:
  - Be honest and transparent about the workflow (for example, using AI tooling such as the Antigravity CLI / `agy` to explore the codebase, test, and draft fixes).
  - Connect to industry context naturally (for example, figures like Linus Torvalds embracing AI in engineering workflows, with the point being that you still own the logic and verify the code).
- **Post structure**:
  1. *Hook*: a real number or progress, or an honest opening line (for example, `3,400+ GitHub contributions this year, but let's be real.`).
  2. *Workflow and tooling*: an honest admission about the assistant tooling (`agy cli`) and the essence of understanding the system.
  3. *Journey*: start small (daily bugfixes, doc fixes) and move to upstream results (Nixpkgs maintainer, merged PRs in htop/k8s).
  4. *Closing statement*: a line that pushes the reader to contribute (for example, `You can contribute your code to open source today. Start small.`).
  5. *Link*: a short profile link (`github.com/ravi-arman`).
- **Hard rule**: obey the global rules, no emoji and no em dash.
