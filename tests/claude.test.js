import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { runClaude, createClaude, buildArgs, childEnv, MODELS } from '../server/engine/claude.js';
import { routeModel, askTutor, callJson } from '../server/engine/tutor.js';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';

const SAMPLE = fs.readFileSync(path.resolve('tests/fixtures/claude-stream.jsonl'), 'utf8');

/** Fake child process. `script(child, calls)` decides what the "CLI" does. */
function fakeSpawn(script) {
  const calls = [];
  const spawnImpl = (bin, args, opts) => {
    const child = new EventEmitter();
    child.stdout = new PassThrough(); child.stderr = new PassThrough();
    let stdin = ''; child.stdin = new PassThrough(); child.stdin.on('data', d => { stdin += d; });
    child.killed = false; child.kill = () => { child.killed = true; };
    const call = { bin, args, opts, get stdin() { return stdin; }, child }; calls.push(call);
    if (args[0] === '--version') setImmediate(() => script(child, call)); else child.stdin.on('end', () => script(child, call));
    return child;
  };
  return { spawnImpl, calls };
}
const emit = (child, out, code = 0) => { child.stdout.end(out); child.stderr.end(); setImmediate(() => child.emit('close', code)); };

test('args never contain user text; the prompt goes on stdin; no shell', async () => {
  const { spawnImpl, calls } = fakeSpawn(c => emit(c, SAMPLE));
  const secret = 'MY-SECRET-QUESTION-TEXT about enzymes';
  await runClaude({ model: 'haiku', system: 'SYSTEM RULES', prompt: secret, spawnImpl, bin: 'claude' });
  const [c] = calls;
  assert.ok(Array.isArray(c.args));
  assert.ok(!c.args.some(a => a.includes('MY-SECRET')), 'user text leaked into argv');
  assert.equal(c.stdin, secret);
  assert.equal(c.opts.shell, false);
  assert.ok(c.args.includes('SYSTEM RULES') && c.args[c.args.indexOf('--system-prompt') + 1] === 'SYSTEM RULES');
});

test('every tool, MCP server, skill and setting source is disabled; run happens in an empty cwd', async () => {
  const args = buildArgs({ model: 'haiku', system: 's' });
  assert.equal(args[args.indexOf('--tools') + 1], '');
  const mi = args.indexOf('--mcp-config'); assert.equal(args[mi + 1], '{"mcpServers":{}}'); assert.ok(args.includes('--strict-mcp-config'));
  assert.ok(args.includes('--disable-slash-commands') && args.includes('--no-session-persistence'));
  assert.equal(args[args.indexOf('--setting-sources') + 1], '');
  assert.ok(!args.includes('--dangerously-skip-permissions') && !args.includes('--allowedTools'));
  const { spawnImpl, calls } = fakeSpawn(c => emit(c, SAMPLE));
  await runClaude({ prompt: 'x', spawnImpl });
  const cwd = calls[0].opts.cwd;
  assert.ok(fs.existsSync(cwd) && fs.readdirSync(cwd).length === 0, 'cwd must be an empty directory');
  assert.ok(cwd.startsWith(os.tmpdir()));
});

test('API keys are never passed to the CLI', () => {
  const e = childEnv({ ANTHROPIC_API_KEY: 'sk-ant-x', ANTHROPIC_AUTH_TOKEN: 't', PATH: '/bin' });
  assert.deepEqual(e, { PATH: '/bin' });
});

test('the engine\'s --jitless (macOS) never reaches the Claude CLI; other NODE_OPTIONS stay', () => {
  assert.deepEqual(childEnv({ NODE_OPTIONS: '--jitless', PATH: '/bin' }), { PATH: '/bin' });
  assert.equal(childEnv({ NODE_OPTIONS: '--jitless --use-openssl-ca' }).NODE_OPTIONS, '--use-openssl-ca');
});

test('model: haiku by default, sonnet only for the deep tier', async () => {
  assert.equal(MODELS.fast, 'haiku'); assert.equal(MODELS.standard, 'haiku'); assert.equal(MODELS.deep, 'sonnet');
  assert.equal(buildArgs({}).at(buildArgs({}).indexOf('--model') + 1), 'haiku');
  const db = openDb(':memory:'); seedCurriculum(db);
  const { spawnImpl, calls } = fakeSpawn(c => emit(c, SAMPLE));
  const runClaude2 = o => runClaude({ ...o, spawnImpl });
  await askTutor({ db, vaultDir: path.resolve('vault'), question: 'what is Km', runClaude: runClaude2 });
  assert.equal(routeModel('what is Km'), 'fast');
  const deepQ = 'In the passage experiment, calculate the current through a 5 ohm resistor and explain the graph';
  assert.equal(routeModel(deepQ, { question: 'x' }), 'deep');
  await askTutor({ db, vaultDir: path.resolve('vault'), question: deepQ, ctx: { question: 'x' }, runClaude: runClaude2 });
  const m = c => c.args[c.args.indexOf('--model') + 1];
  assert.deepEqual(calls.map(m), ['haiku', 'sonnet']);
  assert.ok(!calls[0].args.join(' ').includes('what is Km'));
});

test('streaming parse of a recorded stream-json sample', async () => {
  const chunks = [];
  // deliver in awkward chunk boundaries (mid-line) to exercise line buffering
  const { spawnImpl } = fakeSpawn(c => { const mid = Math.floor(SAMPLE.length / 3); c.stdout.write(SAMPLE.slice(0, mid)); c.stdout.write(SAMPLE.slice(mid, mid * 2)); emit(c, SAMPLE.slice(mid * 2)); });
  const r = await runClaude({ prompt: 'x', spawnImpl, onText: t => chunks.push(t) });
  assert.ok(chunks.length > 10, 'text should stream as deltas');
  assert.equal(chunks.join(''), r.text);
  assert.match(r.text, /^Frequency depends only on the source/);
  assert.equal(r.model, 'claude-haiku-5-5');
  assert.ok(r.usage.output_tokens > 0 && r.usage.input_tokens > 0);
  assert.ok(r.firstTokenMs >= 0);
});

test('not installed: ENOENT maps to not_installed; tutor answers from vault notes only; card falls back to plain', async () => {
  const spawnImpl = () => { const c = new EventEmitter(); c.stdout = new PassThrough(); c.stderr = new PassThrough(); c.stdin = new PassThrough(); c.kill = () => {};
    setImmediate(() => c.emit('error', Object.assign(new Error('spawn claude ENOENT'), { code: 'ENOENT' }))); return c; };
  await assert.rejects(runClaude({ prompt: 'x', spawnImpl }), { code: 'not_installed' });
  const db = openDb(':memory:'); seedCurriculum(db);
  const seen = [];
  const r = await askTutor({ db, vaultDir: path.resolve('vault'), question: 'competitive inhibitor Km', onText: t => seen.push(t), runClaude: o => runClaude({ ...o, spawnImpl }) });
  assert.equal(r.offline, true); assert.equal(r.model, null);
  assert.match(r.text, /Claude Code is not installed/); assert.ok(!/API key/i.test(r.text));
  assert.equal(seen.join(''), r.text);
  assert.equal(db.prepare('SELECT count(*) n FROM tutor_message').get().n, 0);
  const { suggestCard } = await import('../server/engine/generator.js');
  const card = await suggestCard({ stem: 'Light enters glass. What stays the same?', choices: { C: 'Frequency' }, correct: 'C', explanation: 'Frequency is set by the source.' },
    { allowAI: true, runClaude: o => runClaude({ ...o, spawnImpl }) });
  assert.equal(card.source, 'page');
  await assert.rejects(callJson({ model: 'haiku', system: 's', prompt: 'p', runClaude: o => runClaude({ ...o, spawnImpl }) }), { code: 'not_installed' });
});

test('not signed in: error result maps to not_signed_in and the tutor goes offline', async () => {
  const bad = JSON.stringify({ type: 'result', subtype: 'success', is_error: true, result: 'Invalid API key · Please run /login' });
  const { spawnImpl } = fakeSpawn(c => emit(c, bad + '\n'));
  await assert.rejects(runClaude({ prompt: 'x', spawnImpl }), { code: 'not_signed_in' });
  const db = openDb(':memory:'); seedCurriculum(db);
  const r = await askTutor({ db, vaultDir: path.resolve('vault'), question: 'glycolysis', runClaude: o => runClaude({ ...o, spawnImpl }) });
  assert.equal(r.offline, true); assert.match(r.text, /not signed in/);
});

test('timeout and abort kill the process', async () => {
  const { spawnImpl, calls } = fakeSpawn(() => {});
  await assert.rejects(runClaude({ prompt: 'x', spawnImpl, timeoutMs: 30 }), { code: 'timeout' });
  assert.equal(calls[0].child.killed, true);
  const f2 = fakeSpawn(() => {}); const ac = new AbortController();
  const p = runClaude({ prompt: 'x', spawnImpl: f2.spawnImpl, signal: ac.signal });
  setTimeout(() => ac.abort(), 10);
  await assert.rejects(p, { code: 'aborted' });
  assert.equal(f2.calls[0].child.killed, true);
});

test('status: --version then a tiny call; cached; not installed reported', async () => {
  let n = 0;
  const ok = fakeSpawn((c, call) => { n++; if (call.args[0] === '--version') emit(c, '2.1.334 (Claude Code)\n'); else emit(c, SAMPLE); });
  const cl = createClaude({ bin: 'claude', spawnImpl: ok.spawnImpl });
  assert.deepEqual(await cl.status(), { installed: true, version: '2.1.334', signed_in: true, error: null });
  await cl.status(); assert.equal(n, 2, 'second status call must be cached');
  await cl.status({ force: true }); assert.equal(n, 4);
  const missing = () => { const c = new EventEmitter(); c.stdout = new PassThrough(); c.stderr = new PassThrough(); c.kill = () => {};
    setImmediate(() => c.emit('error', Object.assign(new Error('x'), { code: 'ENOENT' }))); return c; };
  const s = await createClaude({ spawnImpl: missing }).status();
  assert.equal(s.installed, false); assert.equal(s.signed_in, false); assert.match(s.error, /not installed/);
  const out = fakeSpawn((c, call) => call.args[0] === '--version' ? emit(c, '2.1.334 (Claude Code)\n') : emit(c, JSON.stringify({ type: 'result', is_error: true, result: 'Not logged in · Please run /login' }) + '\n'));
  const s2 = await createClaude({ spawnImpl: out.spawnImpl }).status();
  assert.equal(s2.installed, true); assert.equal(s2.signed_in, false);
});

// ---- Windows: locating the CLI and the npm .cmd shim ----
import { resolveClaude, buildShellArgs } from '../server/engine/claude.js';

test('resolveClaude (win32): native claude.exe in ~/.local/bin wins, then PATH exe, then npm .cmd shim (shell), else plain name', () => {
  const env = { USERPROFILE: 'C:\\Users\\Ann', PATH: 'C:\\Windows;C:\\Tools', APPDATA: 'C:\\Users\\Ann\\AppData\\Roaming' };
  const has = set => p => set.includes(p);
  assert.deepEqual(resolveClaude({ env, platform: 'win32', exists: has(['C:\\Users\\Ann\\.local\\bin\\claude.exe', 'C:\\Tools\\claude.cmd']) }),
    { bin: 'C:\\Users\\Ann\\.local\\bin\\claude.exe', shell: false, kind: 'native' });
  assert.equal(resolveClaude({ env, platform: 'win32', exists: has(['C:\\Tools\\claude.exe']) }).bin, 'C:\\Tools\\claude.exe');
  const shim = resolveClaude({ env, platform: 'win32', exists: has(['C:\\Users\\Ann\\AppData\\Roaming\\npm\\claude.cmd']) });
  assert.deepEqual(shim, { bin: 'C:\\Users\\Ann\\AppData\\Roaming\\npm\\claude.cmd', shell: true, kind: 'npm-shim' });
  assert.deepEqual(resolveClaude({ env, platform: 'win32', exists: () => false }), { bin: 'claude', shell: false, kind: 'path' });
  assert.deepEqual(resolveClaude({ env: {}, platform: 'linux', exists: () => false }), { bin: 'claude', shell: false, kind: 'path' });
});

test('resolveClaude: ASCEND_CLAUDE_BIN overrides everything; a .cmd override on Windows runs through the shell', () => {
  assert.deepEqual(resolveClaude({ env: { ASCEND_CLAUDE_BIN: 'D:\\x\\claude.exe', USERPROFILE: 'C:\\u' }, platform: 'win32', exists: () => true }), { bin: 'D:\\x\\claude.exe', shell: false, kind: 'override' });
  assert.equal(resolveClaude({ env: { ASCEND_CLAUDE_BIN: 'D:\\x\\claude.cmd' }, platform: 'win32' }).shell, true);
  assert.equal(resolveClaude({ env: { ASCEND_CLAUDE_BIN: '/opt/claude.cmd' }, platform: 'linux' }).shell, false);
});

test('shell mode (.cmd shim): constant args only, quoted paths, system prompt and MCP config in files, prompt on stdin', async () => {
  const secret = 'USER TEXT & calc.exe | "quoted" %PATH%';
  const { spawnImpl, calls } = fakeSpawn((child) => emit(child, SAMPLE));
  const bin = 'C:\\Users\\Ann Lee\\AppData\\Roaming\\npm\\claude.cmd';
  await runClaude({ model: 'haiku', system: 'SYSTEM "RULES" & more', prompt: secret, spawnImpl, bin, shell: true, platform: 'linux' });
  const c = calls[0];
  assert.equal(c.opts.shell, true);
  assert.equal(c.bin, `"${bin}"`);                       // path with a space is quoted as one token
  const joined = c.args.join(' ');
  assert.ok(!joined.includes('calc') && !joined.includes('USER TEXT') && !joined.includes('SYSTEM'), 'no free text on the command line');
  assert.ok(!c.args.some(a => /[&|<>^]/.test(a.replace(/^"[^"]*"$/, ''))), 'no unquoted cmd metacharacters');
  assert.equal(c.stdin, secret);
  const sysArg = c.args[c.args.indexOf('--system-prompt-file') + 1], mcpArg = c.args[c.args.indexOf('--mcp-config') + 1];
  assert.match(sysArg, /^".*system\.txt"$/); assert.match(mcpArg, /^".*mcp\.json"$/);
  assert.ok(c.args.includes('--tools') && c.args[c.args.indexOf('--tools') + 1] === '""', 'tools still disabled');
  assert.ok(!c.args.includes('--system-prompt'));
});

test('shell mode: temp arg files hold the system prompt and are removed afterwards; unsafe model/paths are refused', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'shellargs-'));
  const args = buildShellArgs({ model: 'haiku', system: 'SYS "x" & y', dir });
  assert.equal(fs.readFileSync(path.join(dir, 'system.txt'), 'utf8'), 'SYS "x" & y');
  assert.equal(fs.readFileSync(path.join(dir, 'mcp.json'), 'utf8'), '{"mcpServers":{}}');
  assert.ok(args.every(a => !a.includes('SYS')));
  assert.throws(() => buildShellArgs({ model: 'haiku & calc', dir }), /not allowed/);
  fs.rmSync(dir, { recursive: true });

  const seen = []; const { spawnImpl } = fakeSpawn((child, call) => { seen.push(call.args.map(a => a.replace(/^"|"$/g, '')).filter(a => a.endsWith('system.txt'))); emit(child, SAMPLE); });
  await runClaude({ system: 'S', prompt: 'p', spawnImpl, bin: 'C:\\n\\claude.cmd', shell: true, platform: 'linux' });
  await new Promise(r => setImmediate(r));
  assert.ok(seen[0].length === 1 && !fs.existsSync(seen[0][0]), 'temp args removed after the process closes');
  await assert.rejects(runClaude({ prompt: 'p', spawnImpl, bin: 'C:\\100%\\claude.cmd', shell: true }), e => e.code === 'claude_error' && /cmd\.exe/.test(e.message));
});

test('createClaude on Windows with only an npm shim: status probes through the shell', async () => {
  const { spawnImpl, calls } = fakeSpawn((child, call) => call.args[0] === '--version' ? emit(child, '2.1.0 (Claude Code)\n') : emit(child, SAMPLE));
  const env = { PATH: 'C:\\n', USERPROFILE: 'C:\\u' };
  const orig = resolveClaude({ env: { ASCEND_CLAUDE_BIN: 'C:\\n\\claude.cmd' }, platform: 'win32' });
  assert.equal(orig.shell, true);
  const cl = createClaude({ env: { ...env, ASCEND_CLAUDE_BIN: 'C:\\n\\claude.cmd' }, platform: 'win32', spawnImpl });
  const st = await cl.status();
  assert.equal(st.installed, true); assert.equal(st.signed_in, true);
  assert.ok(calls.every(c => c.opts.shell === true));
  assert.equal(calls[0].bin, '"C:\\n\\claude.cmd"');
});

test('resolveClaude (mac/linux): finds claude outside the GUI PATH (~/.local/bin, ~/.claude/local, homebrew), then PATH', () => {
  const has = list => p => list.includes(p);
  const env = { HOME: '/Users/ann', PATH: '/usr/bin:/opt/x/bin' };
  assert.deepEqual(resolveClaude({ env, platform: 'darwin', exists: has(['/Users/ann/.local/bin/claude', '/opt/homebrew/bin/claude']) }), { bin: '/Users/ann/.local/bin/claude', shell: false, kind: 'native' });
  assert.equal(resolveClaude({ env, platform: 'darwin', exists: has(['/Users/ann/.claude/local/claude']) }).bin, '/Users/ann/.claude/local/claude');
  assert.equal(resolveClaude({ env, platform: 'darwin', exists: has(['/opt/homebrew/bin/claude']) }).bin, '/opt/homebrew/bin/claude');
  assert.equal(resolveClaude({ env, platform: 'darwin', exists: has(['/opt/x/bin/claude']) }).bin, '/opt/x/bin/claude');
});

test('askTutor with no_store saves nothing', async () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  const { spawnImpl } = fakeSpawn(c => emit(c, SAMPLE));
  const r = await askTutor({ db, vaultDir: path.resolve('vault'), question: 'analyze', ctx: { question: 'stem text', no_store: true }, runClaude: o => runClaude({ ...o, spawnImpl }) });
  assert.ok(r.text);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM tutor_message').get().n, 0);
});

test('askTutor never stores question or passage text in context', async () => {
  const db = openDb(':memory:'); seedCurriculum(db);
  const { spawnImpl } = fakeSpawn(c => emit(c, SAMPLE));
  await askTutor({ db, vaultDir: path.resolve('vault'), question: 'why', ctx: { question: 'SECRET-STEM', passage: 'SECRET-PASSAGE', screen: 'missed' }, runClaude: o => runClaude({ ...o, spawnImpl }) });
  const rows = JSON.stringify(db.prepare('SELECT context FROM tutor_message').all());
  assert.ok(!rows.includes('SECRET'), rows); assert.ok(rows.includes('missed'));
});
