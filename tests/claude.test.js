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
