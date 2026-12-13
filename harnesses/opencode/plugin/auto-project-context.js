import { readFileSync, existsSync } from "fs";
import { dirname, join } from "path";
import { execSync } from "child_process";

// Auto project context: umbrella fix
// Opencode sessions often start in an umbrella directory so repo-level AGENTS.md/CLAUDE.md
// files are not loaded. This plugin detects the git root of the edited file (tool.execute.before)
// and injects AGENTS.md/CLAUDE.md from that root into the next system prompt.
// Parity fix for reference_claude_project_dir_umbrella.

export default async ({ directory }) => {
  let lastProjectRoot = null;
  const injectedRoots = new Set();

  function findGitRoot(filePath) {
    const start = filePath ? dirname(filePath) : directory;
    try {
      const root = execSync("git rev-parse --show-toplevel", {
        cwd: start,
        encoding: "utf8",
        timeout: 2000,
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
      return root || null;
    } catch {
      return null;
    }
  }

  function findProjectRootWithAgents(start) {
    // 1. try git root
    const gitRoot = findGitRoot(start);
    if (gitRoot && (existsSync(join(gitRoot, "AGENTS.md")) || existsSync(join(gitRoot, "CLAUDE.md")))) {
      return gitRoot;
    }
    // 2. walk up to look for AGENTS.md/CLAUDE.md without git (non-git project folders)
    let cur = start ? (existsSync(start) && !start.endsWith(".md") ? start : dirname(start)) : directory;
    // cap at 6 levels up so we do not walk all the way to /
    for (let i = 0; i < 6; i++) {
      if (existsSync(join(cur, "AGENTS.md")) || existsSync(join(cur, "CLAUDE.md"))) return cur;
      const parent = dirname(cur);
      if (parent === cur) break;
      cur = parent;
    }
    return gitRoot;
  }

  return {
    "tool.execute.before": async (input, output) => {
      let fp = null;
      const args = output.args || {};
      if (["read", "edit", "write", "glob", "grep", "bash"].includes(input.tool)) {
        fp = args.filePath || args.path || args.workdir || null;
        if (fp && !fp.startsWith("/")) fp = join(directory, fp);
        // bash without workdir/filePath: fall back to directory
        if (input.tool === "bash" && !fp) fp = directory;
      }
      if (fp) {
        const root = findProjectRootWithAgents(fp);
        if (root) lastProjectRoot = root;
      }
    },

    "experimental.chat.system.transform": async (input, output) => {
      const candidates = [];
      if (lastProjectRoot) candidates.push(lastProjectRoot);
      // also check the session directory if not already handled
      if (directory) {
        const dRoot = findProjectRootWithAgents(directory);
        if (dRoot) candidates.push(dRoot);
      }

      const seen = new Set();
      for (const root of candidates) {
        if (seen.has(root)) continue;
        seen.add(root);
        if (injectedRoots.has(root)) continue;

        for (const name of ["AGENTS.md", "CLAUDE.md"]) {
          const p = join(root, name);
          if (existsSync(p)) {
            try {
              const c = readFileSync(p, "utf8").slice(0, 12000);
              output.system.push(`## Project context: ${root}/${name}\n${c}`);
              injectedRoots.add(root);
            } catch {}
            break;
          }
        }
      }
    },
  };
};
