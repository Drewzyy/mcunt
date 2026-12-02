import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { compareVersions, checkForUpdate, stageUpdate } from '../server/engine/updater.js';

const exe = Buffer.concat([Buffer.from('MZ'), crypto.randomBytes(1000)]);
const fakeFetch = (body, digest) => async url => url.includes('api.github.com')
  ? { ok: true, json: async () => ({ tag_name: 'v0.9.0', html_url: 'u', body: 'notes', assets: [{ name: 'MCAT-Ascend.exe', size: body.length, browser_download_url: 'https://dl/x.exe', digest }] }) }
  : { ok: true, arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.length) };

test('version comparison', () => {
  assert.equal(compareVersions('v0.10.0', '0.9.9'), 1);
  assert.equal(compareVersions('0.3.1', 'v0.3.1'), 0);
  assert.equal(compareVersions('0.3.0', '0.3.1'), -1);
});

test('verified download swaps the exe and keeps the old one', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'upd-')), cur = path.join(dir, 'MCAT-Ascend.exe');
  fs.writeFileSync(cur, 'MZold');
  const sha = crypto.createHash('sha256').update(exe).digest('hex');
  const info = await checkForUpdate('0.3.1', { fetchImpl: fakeFetch(exe, 'sha256:' + sha) });
  assert.equal(info.newer, true); assert.equal(info.asset.sha256, sha);
  const r = await stageUpdate(info, cur, { fetchImpl: fakeFetch(exe) });
  assert.equal(r.applied, true);
  assert.deepEqual(fs.readFileSync(cur), exe);
  assert.equal(fs.readFileSync(path.join(dir, 'MCAT-Ascend.old.exe'), 'utf8'), 'MZold');
});

test('bad checksum or non-exe download leaves the current exe untouched', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'upd-')), cur = path.join(dir, 'MCAT-Ascend.exe');
  fs.writeFileSync(cur, 'MZold');
  const info = await checkForUpdate('0.3.1', { fetchImpl: fakeFetch(exe, 'sha256:' + '0'.repeat(64)) });
  await assert.rejects(stageUpdate(info, cur, { fetchImpl: fakeFetch(exe) }), /checksum/);
  const html = Buffer.from('<html>not an exe</html>');
  const info2 = await checkForUpdate('0.3.1', { fetchImpl: fakeFetch(html) });
  await assert.rejects(stageUpdate(info2, cur, { fetchImpl: fakeFetch(html) }), /not a Windows executable/);
  assert.equal(fs.readFileSync(cur, 'utf8'), 'MZold');
  assert.equal(fs.existsSync(path.join(dir, 'MCAT-Ascend.old.exe')), false);
});

test('already current: nothing to do', async () => {
  const info = await checkForUpdate('0.9.0', { fetchImpl: fakeFetch(exe) });
  assert.equal(info.newer, false);
});

test('extension manifest version matches the app version (the extension self-updates when the app is newer)', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const man = JSON.parse(fs.readFileSync(new URL('../extension/manifest.json', import.meta.url), 'utf8'));
  assert.equal(man.version, pkg.version);
});
