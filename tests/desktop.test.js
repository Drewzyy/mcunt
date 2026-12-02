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
