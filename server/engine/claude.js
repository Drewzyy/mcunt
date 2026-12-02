// AI provider: the locally installed Claude Code CLI (`claude -p`), signed in with the user's own Claude account.
// No API keys anywhere: this module never reads, stores or forwards one (ANTHROPIC_API_KEY / ANTHROPIC_AUTH_TOKEN are
// stripped from the child's environment so usage always goes through the Claude login and plan).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/** Tier -> CLI model alias. Haiku unless the router asks for 'deep'. Env overrides are alias strings, never keys. */
export const MODELS = {
  fast: process.env.ASCEND_MODEL_FAST || 'haiku',
  standard: process.env.ASCEND_MODEL_STANDARD || 'haiku',
  deep: process.env.ASCEND_MODEL_DEEP || 'sonnet',
};

/** Every built-in tool is off (`--tools ""`), no MCP servers load, no skills/slash commands, no settings/hooks, nothing persisted. */
export const SAFE_FLAGS = [
  '--tools', '',
  '--strict-mcp-config', '--mcp-config', '{"mcpServers":{}}',
  '--disable-slash-commands',
  '--setting-sources', '',
  '--no-session-persistence',
];

/** Argument vector for one call. Fixed flags + model + system prompt only: the user's content goes on stdin. */
export function buildArgs({ model = MODELS.fast, system, stream = true } = {}) {
  const args = ['-p', '--model', model];
  if (stream) args.push('--output-format', 'stream-json', '--verbose', '--include-partial-messages');
  else args.push('--output-format', 'json');
  args.push(...SAFE_FLAGS);
  if (system) args.push('--system-prompt', system);
  return args;
}

export function claudeBin(env = process.env, platform = process.platform) {
  if (env.ASCEND_CLAUDE_BIN) return env.ASCEND_CLAUDE_BIN;
  if (platform === 'win32') {
    // Spawned without a shell, so a .cmd shim cannot run; the native installer ships claude.exe.
    for (const dir of (env.PATH || env.Path || '').split(path.delimiter).filter(Boolean)) {
      const p = path.join(dir, 'claude.exe');
      try { if (fs.statSync(p).isFile()) return p; } catch {}
    }
  }
  return 'claude';
}

/** Environment for the child: ours minus anything that would switch it to API-key billing. */
export function childEnv(env = process.env) {
  const e = { ...env };
  delete e.ANTHROPIC_API_KEY; delete e.ANTHROPIC_AUTH_TOKEN;
  return e;
}

let emptyCwd = null;
/** An empty directory so no CLAUDE.md / project settings are ever picked up. */
function workDir() {
  if (!emptyCwd || !fs.existsSync(emptyCwd)) emptyCwd = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-claude-'));
  return emptyCwd;
}

const AUTH_RE = /not logged in|please run \/?login|\/login|invalid api key|authentication|oauth|unauthorized|credit balance|401/i;
const aiError = (code, message, extra = {}) => Object.assign(new Error(message), { code, status: code === 'timeout' || code === 'aborted' ? 504 : 412, ...extra });

/**
 * Run one prompt through `claude -p`. `prompt` is written to stdin. Streams text deltas to onText.
 * Resolves {text, model, usage, firstTokenMs}. Rejects with err.code in
 * 'not_installed' | 'not_signed_in' | 'timeout' | 'aborted' | 'claude_error'.
 */
export function runClaude({ model = MODELS.fast, system, prompt, onText, signal, timeoutMs = 180_000, bin = claudeBin(), spawnImpl = spawn, env = childEnv(), cwd } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(aiError('aborted', 'cancelled'));
    let child;
    try { child = spawnImpl(bin, buildArgs({ model, system }), { cwd: cwd || workDir(), env, shell: false, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] }); }
    catch (e) { return reject(e.code === 'ENOENT' ? aiError('not_installed', 'Claude Code is not installed') : aiError('claude_error', e.message)); }
    const t0 = Date.now();
    let text = '', firstTokenMs = null, usage = {}, resolvedModel = null, resultLine = null, buf = '', stderr = '', settled = false;
    const finish = (fn, v) => { if (settled) return; settled = true; clearTimeout(timer); signal?.removeEventListener?.('abort', onAbort); fn(v); };
    const kill = () => { try { child.kill('SIGKILL'); } catch {} };
    const timer = setTimeout(() => { kill(); finish(reject, aiError('timeout', `Claude did not answer within ${Math.round(timeoutMs / 1000)} s`)); }, timeoutMs);
    const onAbort = () => { kill(); finish(reject, aiError('aborted', 'cancelled')); };
    signal?.addEventListener?.('abort', onAbort, { once: true });

    const onLine = line => {
      if (!line.trim()) return;
      let j; try { j = JSON.parse(line); } catch { return; }
      if (j.type === 'stream_event') {
        const ev = j.event || {};
        if (ev.type === 'message_start') resolvedModel = ev.message?.model || resolvedModel;
        else if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta' && ev.delta.text) {
          if (firstTokenMs == null) firstTokenMs = Date.now() - t0;
          text += ev.delta.text; onText?.(ev.delta.text);
        }
      } else if (j.type === 'result') resultLine = j;
    };
    child.stdout.on('data', d => { buf += d.toString('utf8'); let i; while ((i = buf.indexOf('\n')) >= 0) { onLine(buf.slice(0, i)); buf = buf.slice(i + 1); } });
    child.stderr?.on('data', d => { if (stderr.length < 4000) stderr += d.toString('utf8'); });
    child.on('error', e => finish(reject, e.code === 'ENOENT' ? aiError('not_installed', 'Claude Code is not installed (the `claude` command was not found)') : aiError('claude_error', e.message)));
    child.on('close', code => {
      if (buf.trim()) onLine(buf);
      if (resultLine) {
        const r = resultLine, u = r.usage || {};
        usage = { input_tokens: (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) || null, output_tokens: u.output_tokens ?? null };
        if (r.is_error) {
          const msg = String(r.result || stderr || 'Claude returned an error').slice(0, 300);
          return finish(reject, AUTH_RE.test(msg) ? aiError('not_signed_in', `Claude is not signed in: ${msg}`) : aiError('claude_error', msg));
        }
        if (!text && typeof r.result === 'string') { text = r.result; if (text) onText?.(text); }
      } else if (code !== 0 || !text) {
        const msg = (stderr || `claude exited with code ${code}`).trim().slice(0, 300);
        return finish(reject, AUTH_RE.test(msg) ? aiError('not_signed_in', `Claude is not signed in: ${msg}`) : aiError('claude_error', msg));
      }
      finish(resolve, { text, model: resolvedModel || model, usage, firstTokenMs });
    });
    child.stdin.on('error', () => {});
    child.stdin.end(prompt ?? '');
  });
}

/** Cheap one-shot: run, return the whole text (no streaming callback). */
export const runClaudeText = opts => runClaude(opts).then(r => r.text);

/**
 * Availability: `claude --version` (installed) then one tiny `-p` call (signed in). Cached; failures expire quickly so
 * installing or signing in is noticed. `{ installed, version, signed_in, error }`.
 */
export function createClaude({ bin = claudeBin(), spawnImpl = spawn, env = childEnv(), okTtlMs = 10 * 60_000, failTtlMs = 15_000, probeTimeoutMs = 60_000 } = {}) {
  let cache = null, inflight = null;
  const run = opts => runClaude({ bin, spawnImpl, env, ...opts }).then(r => { if (cache && !cache.signed_in) cache = null; else if (cache) cache.at = Date.now(); return r; },
    e => { if (e.code === 'not_signed_in') cache = { installed: true, version: cache?.version ?? null, signed_in: false, error: e.message, at: Date.now() }; throw e; });
  const version = () => new Promise(resolve => {
    let out = '', done = false, c;
    const fin = v => { if (!done) { done = true; clearTimeout(t); resolve(v); } };
    const t = setTimeout(() => { try { c?.kill('SIGKILL'); } catch {} fin({ error: 'claude --version timed out' }); }, 15_000);
    try { c = spawnImpl(bin, ['--version'], { cwd: workDir(), env, shell: false, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return fin({ missing: e.code === 'ENOENT', error: e.message }); }
    c.stdout.on('data', d => { out += d; });
    c.on('error', e => fin({ missing: e.code === 'ENOENT', error: e.message }));
    c.on('close', code => fin(code === 0 && out.trim() ? { version: out.trim().replace(/\s*\(Claude Code\)\s*$/, '') } : { error: `claude --version exited with code ${code}` }));
  });
  async function probe() {
    const v = await version();
    if (v.error) return { installed: false, version: null, signed_in: false, error: v.missing ? 'Claude Code is not installed (the `claude` command was not found).' : v.error };
    try { await runClaude({ model: MODELS.fast, prompt: 'Reply with the single word OK.', bin, spawnImpl, env, timeoutMs: probeTimeoutMs }); return { installed: true, version: v.version, signed_in: true, error: null }; }
    catch (e) { return { installed: true, version: v.version, signed_in: false, error: e.code === 'timeout' ? e.message : e.message }; }
  }
  async function status({ force = false } = {}) {
    if (!force && cache && Date.now() - cache.at < (cache.signed_in ? okTtlMs : failTtlMs)) { const { at, ...s } = cache; return s; }
    inflight ||= probe().finally(() => { inflight = null; });
    const s = await inflight; cache = { ...s, at: Date.now() };
    return s;
  }
  return { run, status };
}
