#!/usr/bin/env node
// Sync ~/.claude assets to ~/.config/opencode.
//
// Why conversion is needed instead of a symlink: Claude Code agent frontmatter uses
// `tools: ["Read","Grep"]` (Claude tool name array) and `model: sonnet`.
// opencode expects `tools: {read: true}` (object, lowercase names) and model
// "provider/model". A single invalid agent file causes the ENTIRE opencode config
// to fail to load, so this is not merely cosmetic.
//
// Commands are safe to symlink: opencode tolerates extra frontmatter
// (`argument-hint`) and `$ARGUMENTS` syntax is identical.
//
// Re-run whenever ~/.claude/agents changes: node ~/.config/opencode/bin/sync-claude-assets.mjs
// Check drift without writing anything: node ~/.config/opencode/bin/sync-claude-assets.mjs status
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, symlinkSync, existsSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { homedir } from 'node:os';

const HOME = homedir();
const SRC_AGENTS = join(HOME, '.claude/agents');
const SRC_COMMANDS = join(HOME, '.claude/commands');
const DST_AGENTS = join(HOME, '.config/opencode/agent');
const DST_COMMANDS = join(HOME, '.config/opencode/command');
const MANIFEST = join(HOME, '.config/opencode/.sync-manifest.json');
const MODE = (process.argv[2] || 'sync').toLowerCase();
const MARKER = '# generated: sync-claude-assets';

// Single place to configure subagent model routing.
// Empty = follow the session model (selected in TUI / opencode.jsonc).
const MODEL = {
  opus: '',                                          // follow session model (oc/* died 22 Aug 2026, do not reuse)
  sonnet: '',                                        // follow session model
  haiku: '9router/gemini/gemini-3.5-flash-lite',     // lightweight agents
};

// Claude tool name -> opencode tool name. Anything missing here is ignored
// (e.g. MCP tools: in opencode access is governed by mcp config, not frontmatter).
const TOOLS = {
  read: 'read', write: 'write', edit: 'edit', multiedit: 'edit', notebookedit: 'edit',
  grep: 'grep', glob: 'glob', bash: 'bash', ls: 'list', list: 'list',
  webfetch: 'webfetch', websearch: 'websearch', task: 'task', todowrite: 'todowrite',
  skill: 'skill',
};
// Tools explicitly set to false when an agent does not request them (read-only
// agents must be strictly read-only, not merely omitting the keys).
const MUTATING = ['write', 'edit', 'patch', 'bash'];

// Claude Code-specific commands with no equivalent in opencode.
const SKIP_COMMANDS = new Set(['auto-update.md', 'cost-report.md', 'statusline.md']);

function parseFrontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return [null, text];
  const fm = {};
  let key = null;
  for (const line of m[1].split('\n')) {
    const kv = /^([a-zA-Z0-9_-]+):\s*(.*)$/.exec(line);
    if (kv) { key = kv[1]; fm[key] = kv[2]; }
    else if (key && line.trim()) fm[key] += ' ' + line.trim(); // multi-line value
  }
  return [fm, text.slice(m[0].length)];
}

function toolList(raw) {
  if (!raw) return null;
  const v = raw.trim();
  if (v === '*' || v === 'all') return null; // all tools: do not restrict
  return v.replace(/^\[|\]$/g, '')
    .split(',')
    .map((t) => t.trim().replace(/^["']|["']$/g, '').toLowerCase())
    .map((t) => TOOLS[t])
    .filter(Boolean);
}

function yamlString(s) {
  return JSON.stringify(String(s ?? '').replace(/\s+/g, ' ').trim());
}

function sha1(s) {
  return createHash('sha1').update(s).digest('hex').slice(0, 12);
}

// Convert one Claude agent -> opencode agent content. Pure (no write I/O),
// so status mode can compare without touching disk.
function convertAgent(text) {
  const [fm, body] = parseFrontmatter(text);
  if (!fm) return null;

  const lines = ['---', `# generated: sync-claude-assets, do not edit manually`];
  lines.push(`description: ${yamlString(fm.description)}`);
  lines.push('mode: subagent');

  const model = MODEL[(fm.model || '').trim()];
  if (model) lines.push(`model: ${model}`);

  const allowed = toolList(fm.tools);
  if (allowed) {
    const map = {};
    for (const t of allowed) map[t] = true;
    for (const t of MUTATING) if (!map[t]) map[t] = false;
    lines.push('tools:');
    for (const [t, v] of Object.entries(map)) lines.push(`  ${t}: ${v}`);
  }
  lines.push('---', '');

  return lines.join('\n') + body;
}

function readManifest() {
  try {
    return JSON.parse(readFileSync(MANIFEST, 'utf8'));
  } catch {
    return null;
  }
}

// Expected map: { agents: {file: content}, commands: [file] }
function expected() {
  const agents = {};
  for (const file of readdirSync(SRC_AGENTS).filter((f) => f.endsWith('.md'))) {
    const out = convertAgent(readFileSync(join(SRC_AGENTS, file), 'utf8'));
    if (out) agents[file] = out;
  }
  const commands = readdirSync(SRC_COMMANDS)
    .filter((f) => f.endsWith('.md') && !SKIP_COMMANDS.has(f));
  return { agents, commands };
}

if (MODE === 'status') {
  const exp = expected();
  const prev = readManifest();
  const drift = { needSync: [], orphan: [], edited: [], brokenLink: [] };

  for (const [file, content] of Object.entries(exp.agents)) {
    const dst = join(DST_AGENTS, file);
    if (!existsSync(dst)) drift.needSync.push(`agent/${file} (new in ~/.claude)`);
    else if (readFileSync(dst, 'utf8') !== content) {
      if (prev?.agents?.[file] === sha1(content)) drift.edited.push(`agent/${file} (output edited manually)`);
      else drift.needSync.push(`agent/${file} (source changed)`);
    }
  }
  for (const f of readdirSync(DST_AGENTS)) {
    const dst = join(DST_AGENTS, f);
    if (f.endsWith('.md') && readFileSync(dst, 'utf8').includes(MARKER) && !exp.agents[f]) {
      drift.orphan.push(`agent/${f} (source in ~/.claude removed)`);
    }
  }
  for (const file of exp.commands) {
    const dst = join(DST_COMMANDS, file);
    if (lstatSync(dst, { throwIfNoEntry: false })?.isSymbolicLink() && !existsSync(dst)) {
      drift.brokenLink.push(`command/${file} (broken symlink)`);
    } else if (!existsSync(dst)) drift.needSync.push(`command/${file} (not linked yet)`);
  }

  const total = Object.values(drift).reduce((n, a) => n + a.length, 0);
  if (!prev) console.log('manifest: missing (sync has never run on this machine)');
  for (const [k, items] of Object.entries(drift)) {
    for (const i of items) console.log(`${k}: ${i}`);
  }
  console.log(total ? `drift: ${total} item(s), run sync with no arguments` : 'clean: no drift');
  process.exit(total || !prev ? 1 : 0);
}

if (MODE !== 'sync') {
  console.error(`unknown mode: ${MODE} (use: sync | status)`);
  process.exit(2);
}

mkdirSync(DST_AGENTS, { recursive: true });
mkdirSync(DST_COMMANDS, { recursive: true });

// Remove previously generated agents so agents deleted in ~/.claude are also removed.
for (const f of readdirSync(DST_AGENTS)) {
  if (f.endsWith('.md') && readFileSync(join(DST_AGENTS, f), 'utf8').includes(MARKER)) {
    rmSync(join(DST_AGENTS, f));
  }
}

const exp = expected();
const hashes = {};
let agents = 0;
for (const [file, content] of Object.entries(exp.agents)) {
  writeFileSync(join(DST_AGENTS, file), content);
  hashes[file] = sha1(content);
  agents++;
}

// Prune symlinks whose source files are gone. Agents above were already cleaned
// via rmSync, but commands were not: commands deleted or quarantined in
// ~/.claude/commands left broken symlinks behind, and opencode still registered
// them until reading failed.
let pruned = 0;
for (const f of readdirSync(DST_COMMANDS)) {
  const dst = join(DST_COMMANDS, f);
  if (lstatSync(dst, { throwIfNoEntry: false })?.isSymbolicLink() && !existsSync(dst)) {
    rmSync(dst);
    pruned++;
  }
}

let commands = 0;
for (const file of exp.commands) {
  const dst = join(DST_COMMANDS, file);
  if (existsSync(dst) || lstatSync(dst, { throwIfNoEntry: false })) rmSync(dst);
  symlinkSync(join(SRC_COMMANDS, file), dst);
  commands++;
}

writeFileSync(MANIFEST, JSON.stringify({
  version: 1,
  time: new Date().toISOString(),
  skipCommands: [...SKIP_COMMANDS].sort(),
  agents: hashes,
  commands: exp.commands,
}, null, 2) + '\n');

console.log(`agent: ${agents} converted -> ${DST_AGENTS}`);
console.log(`command: ${commands} symlinked -> ${DST_COMMANDS}${pruned ? `, ${pruned} broken symlink(s) pruned` : ''}`);
console.log(`manifest: ${MANIFEST}`);
