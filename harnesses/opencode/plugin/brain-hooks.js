import { readFileSync, existsSync, readdirSync, statSync } from "fs";
import { join } from "path";

// Claude Code parity hook -> opencode
// Claude has 2 SessionStart hooks: global brain-index.sh + vault-local session-init.sh
// opencode does not have SessionStart, so inject via experimental.chat.system.transform
// Also inject auto-memory instructions so the model writes MEMORY.md like in Claude.

export const BrainHooks = async ({ directory }) => {
  return {
    "experimental.chat.system.transform": async (input, output) => {
      const vault = `${process.env.HOME}/Projects/secondbrain`;
      const index = join(vault, "INDEX.md");

      // 1. Global: INDEX.md (lean, like brain-index.sh)
      if (existsSync(index)) {
        try {
          const content = readFileSync(index, "utf8").slice(0, 8000);
          output.system.push(
            `## Ravi's Second Brain (vault index)\nPersonal notes. Read individual files under ~/Projects/secondbrain/ on-demand when relevant.\n\n${content}`
          );
        } catch {}
      }

      // 2. Vault-local: daily + last session (only when cwd is inside the vault)
      if (directory.startsWith(vault)) {
        const today = new Date().toISOString().slice(0, 10);
        const daily = join(vault, "daily", `${today}.md`);
        if (existsSync(daily)) {
          try {
            const d = readFileSync(daily, "utf8").slice(0, 4000);
            output.system.push(`## Today's daily note (${today})\n${d}`);
          } catch {}
        }

        const sessionsDir = join(vault, "AI/sessions");
        if (existsSync(sessionsDir)) {
          try {
            const files = readdirSync(sessionsDir)
              .filter((f) => f.endsWith(".md"))
              .map((f) => ({ f, t: statSync(join(sessionsDir, f)).mtimeMs }))
              .sort((a, b) => b.t - a.t);
            if (files.length > 0) {
              const last = join(sessionsDir, files[0].f);
              const c = readFileSync(last, "utf8").slice(0, 4000);
              output.system.push(`## Last session (${files[0].f.replace(".md", "")})\n${c}`);
            }
          } catch {}
        }
      }

      // 3. Auto-memory instructions (Claude Code auto-memory parity)
      output.system.push(
        `## Auto-memory (Claude Code parity)\n` +
          `If this session produces important context worth remembering (preferences, decisions, technical gotchas, project status), write a concise note to the memory vault:\n` +
          `- Global: ~/.claude/projects/-home-ravi-Projects/memory/MEMORY.md (index) + detailed feedback_*.md / project_*.md / reference_*.md files\n` +
          `- Format: "- [Title](file_name.md): one-line description"\n` +
          `- Never write secrets, tokens, or PII. Check existing files first to avoid duplicates.`
      );
    },
  };
};

export const Plugin = BrainHooks;
export default BrainHooks;
