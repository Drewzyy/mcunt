import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { createApp } from '../server/app.js';

const release = { tag_name: 'v99.0.0', html_url: 'https://github.com/example/releases/tag/v99.0.0', body: 'notes', assets: [{ name: 'MCAT-Ascend.exe', size: 3, browser_download_url: 'https://dl/x.exe' }] };
const fetchImpl = async url => { if (!url.includes('api.github.com')) throw new Error('desktop shell must not download assets: ' + url); return { ok: true, json: async () => release }; };

async function post(app, p) {
  const port = app.server.address().port;
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: p, method: 'POST', headers: { 'x-ascend-token': app.token, 'content-type': 'application/json' } },
      res => { let b = ''; res.on('data', d => b += d); res.on('end', () => resolve(JSON.parse(b))); });
    req.on('error', reject); req.end('{}');
  });
}

test('ASCEND_SHELL=tauri: update check reports "available" with the release page and never downloads', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-desktop-'));
  process.env.ASCEND_SHELL = 'tauri';
  const app = createApp({ dataDir: dir, vaultDir: path.join(dir, 'vault'), fetchImpl });
  try {
    await new Promise(r => app.server.listen(0, '127.0.0.1', r));
    const r = await post(app, '/api/update/check');
    assert.equal(r.status, 'available');
    assert.equal(r.latest, 'v99.0.0');
    assert.equal(r.url, release.html_url);
    const restart = await post(app, '/api/restart');
    assert.match(restart.error, /standalone/);
  } finally { delete process.env.ASCEND_SHELL; app.server.close(); }
});

test('without ASCEND_SHELL a non-packaged run still reports unsupported (standalone behavior unchanged)', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-desktop-'));
  const app = createApp({ dataDir: dir, vaultDir: path.join(dir, 'vault'), fetchImpl });
  try {
    await new Promise(r => app.server.listen(0, '127.0.0.1', r));
    assert.equal((await post(app, '/api/update/check')).status, 'unsupported');
  } finally { app.server.close(); }
});

async function csp(app) {
  const port = app.server.address().port;
  return new Promise((resolve, reject) => http.get({ host: '127.0.0.1', port, path: '/' }, res => { res.resume(); res.on('end', () => resolve(res.headers['content-security-policy'])); }).on('error', reject));
}

test('CSP lets the desktop shell use its IPC bridge (folder picker) and nothing else; a browser keeps connect-src self', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-desktop-'));
  const app = createApp({ dataDir: dir, vaultDir: path.join(dir, 'vault'), fetchImpl });
  try {
    await new Promise(r => app.server.listen(0, '127.0.0.1', r));
    assert.match(await csp(app), /connect-src 'self'; frame-src/);
    process.env.ASCEND_SHELL = 'tauri';
    assert.match(await csp(app), /connect-src 'self' ipc: http:\/\/ipc\.localhost; frame-src/);
  } finally { delete process.env.ASCEND_SHELL; app.server.close(); }
});

test('the web UI offers "Choose folder…" only through the Tauri bridge and the page can call only pick_folder', () => {
  const ui = fs.readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  assert.match(ui, /typeof window\.__TAURI_INTERNALS__\?\.invoke === 'function' \? h\('button', \{ id: 'pick-folder'/);
  assert.deepEqual([...ui.matchAll(/__TAURI_INTERNALS__\.invoke\('([a-z_]+)'/g)].map(m => m[1]), ['pick_folder']);
  const cap = JSON.parse(fs.readFileSync(new URL('../desktop/src-tauri/capabilities/folder-picker.json', import.meta.url), 'utf8'));
  assert.deepEqual(cap.permissions, ['allow-pick-folder']);
  assert.ok(cap.remote.urls.every(u => /^http:\/\/(127\.0\.0\.1|localhost):\*$/.test(u)), 'only the local engine origin');
  const main = fs.readFileSync(new URL('../desktop/src-tauri/src/main.rs', import.meta.url), 'utf8');
  assert.match(main, /generate_handler!\[pick_folder\]/); assert.match(main, /tauri_plugin_single_instance::init/);
  assert.ok(main.indexOf('tauri_plugin_single_instance::init') < main.indexOf('tauri_plugin_dialog::init()'), 'single-instance is registered first');
});

test('notifications wiring: plugin registered, per-launch secret passed to the engine, nothing granted to the page', () => {
  const rs = fs.readFileSync(new URL('../desktop/src-tauri/src/main.rs', import.meta.url), 'utf8');
  const cargo = fs.readFileSync(new URL('../desktop/src-tauri/Cargo.toml', import.meta.url), 'utf8');
  assert.match(cargo, /tauri-plugin-notification = "2"/);
  assert.match(rs, /\.plugin\(tauri_plugin_notification::init\(\)\)/);
  assert.match(rs, /\.env\("ASCEND_SHELL_TOKEN", shell_token\)/);
  assert.match(rs, /\/api\/notifications\/due\?via=shell/);
  for (const f of fs.readdirSync(new URL('../desktop/src-tauri/capabilities/', import.meta.url)))
    assert.doesNotMatch(fs.readFileSync(new URL('../desktop/src-tauri/capabilities/' + f, import.meta.url), 'utf8'), /notification/, `${f} must not expose the notification plugin to the page`);
});

test('in the desktop shell the engine reports in_shell so the web page does not poll a second time', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-desktop-n-'));
  process.env.ASCEND_SHELL = 'tauri';
  const app = createApp({ dataDir: dir, vaultDir: path.join(dir, 'vault'), fetchImpl });
  try {
    await new Promise(r => app.server.listen(0, '127.0.0.1', r));
    const port = app.server.address().port;
    const j = await (await fetch(`http://127.0.0.1:${port}/api/notifications/settings`, { headers: { 'x-ascend-token': app.token } })).json();
    assert.equal(j.in_shell, true); assert.equal(j.max_per_day, 4);
  } finally { delete process.env.ASCEND_SHELL; app.server.close(); }
});
