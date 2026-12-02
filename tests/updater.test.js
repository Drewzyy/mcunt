import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { compareVersions, checkForUpdate, stageUpdate, pickAsset, validateExecutable } from '../server/engine/updater.js';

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
  const info = await checkForUpdate('0.3.1', { fetchImpl: fakeFetch(exe, 'sha256:' + sha), platform: 'win32' });
  assert.equal(info.newer, true); assert.equal(info.asset.sha256, sha);
  const r = await stageUpdate(info, cur, { fetchImpl: fakeFetch(exe), platform: 'win32' });
  assert.equal(r.applied, true);
  assert.deepEqual(fs.readFileSync(cur), exe);
  assert.equal(fs.readFileSync(path.join(dir, 'MCAT-Ascend.old.exe'), 'utf8'), 'MZold');
});

test('bad checksum or non-exe download leaves the current exe untouched', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'upd-')), cur = path.join(dir, 'MCAT-Ascend.exe');
  fs.writeFileSync(cur, 'MZold');
  const info = await checkForUpdate('0.3.1', { fetchImpl: fakeFetch(exe, 'sha256:' + '0'.repeat(64)), platform: 'win32' });
  await assert.rejects(stageUpdate(info, cur, { fetchImpl: fakeFetch(exe), platform: 'win32' }), /checksum/);
  const html = Buffer.from('<html>not an exe</html>');
  const info2 = await checkForUpdate('0.3.1', { fetchImpl: fakeFetch(html), platform: 'win32' });
  await assert.rejects(stageUpdate(info2, cur, { fetchImpl: fakeFetch(html), platform: 'win32' }), /not a Windows executable/);
  assert.equal(fs.readFileSync(cur, 'utf8'), 'MZold');
  assert.equal(fs.existsSync(path.join(dir, 'MCAT-Ascend.old.exe')), false);
});

test('already current: nothing to do', async () => {
  const info = await checkForUpdate('0.9.0', { fetchImpl: fakeFetch(exe), platform: 'win32' });
  assert.equal(info.newer, false);
});

test('extension manifest version matches the app version (the extension self-updates when the app is newer)', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const man = JSON.parse(fs.readFileSync(new URL('../extension/manifest.json', import.meta.url), 'utf8'));
  assert.equal(man.version, pkg.version);
});

test('macOS: picks exactly MCAT-Ascend-macos, validates Mach-O, sets exec bit, keeps .old', async () => {
  const assets = [{ name: 'MCAT-Ascend.exe' }, { name: 'MCAT-Ascend-macOS.zip' }, { name: 'MCAT-Ascend-macos', size: 1 }];
  assert.equal(pickAsset(assets, 'darwin').name, 'MCAT-Ascend-macos');
  assert.equal(pickAsset(assets, 'win32').name, 'MCAT-Ascend.exe');
  assert.equal(pickAsset(assets, 'linux'), undefined);
  assert.equal(validateExecutable(Buffer.from('cffaedfe00000000', 'hex'), 'darwin'), true);
  assert.equal(validateExecutable(Buffer.from('cafebabe00000000', 'hex'), 'darwin'), true);
  assert.equal(validateExecutable(Buffer.from('MZ\0\0\0\0'), 'darwin'), false);
  assert.equal(validateExecutable(Buffer.from('cffaedfe00000000', 'hex'), 'win32'), false);
  const macho = Buffer.concat([Buffer.from('cffaedfe', 'hex'), crypto.randomBytes(1000)]);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'upd-')), cur = path.join(dir, 'MCAT-Ascend-macos');
  fs.writeFileSync(cur, 'old');
  const f = async url => url.includes('api.github.com')
    ? { ok: true, json: async () => ({ tag_name: 'v0.9.0', html_url: 'u', body: '', assets: [{ name: 'MCAT-Ascend.exe', size: 5, browser_download_url: 'https://dl/e' }, { name: 'MCAT-Ascend-macos', size: macho.length, browser_download_url: 'https://dl/m' }] }) }
    : { ok: true, arrayBuffer: async () => macho.buffer.slice(macho.byteOffset, macho.byteOffset + macho.length) };
  const info = await checkForUpdate('0.3.1', { fetchImpl: f, platform: 'darwin' });
  assert.equal(info.asset.name, 'MCAT-Ascend-macos');
  const r = await stageUpdate(info, cur, { fetchImpl: f, platform: 'darwin' });
  assert.equal(r.applied, true);
  assert.deepEqual(fs.readFileSync(cur), macho);
  if (process.platform !== 'win32') assert.equal(fs.statSync(cur).mode & 0o755, 0o755); // POSIX mode bits don't exist on Windows
  assert.equal(fs.readFileSync(path.join(dir, 'MCAT-Ascend-macos.old'), 'utf8'), 'old');
  // a Windows exe is rejected on macOS and leaves the binary alone
  const bad = Buffer.concat([Buffer.from('MZ'), crypto.randomBytes(100)]);
  const f2 = async url => url.includes('api.github.com') ? f(url) : { ok: true, arrayBuffer: async () => bad.buffer.slice(bad.byteOffset, bad.byteOffset + bad.length) };
  await assert.rejects(stageUpdate({ ...info, asset: { ...info.asset, size: bad.length } }, cur, { fetchImpl: f2, platform: 'darwin' }), /not a macOS executable/);
});

test('portable home falls back to ~/Documents/MCAT Ascend on macOS translocated paths', async () => {
  const { portableHome } = await import('../server/app.js');
  assert.equal(portableHome('/private/var/folders/x/AppTranslocation/ABC/d/MCAT-Ascend-macos', 'darwin', '/Users/u'), path.join('/Users/u', 'Documents', 'MCAT Ascend'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ph-'));
  assert.equal(portableHome(path.join(dir, 'MCAT-Ascend-macos'), 'darwin', '/Users/u'), path.join(dir, 'MCAT Ascend Data'));
});

test('the standalone updater never picks the desktop installer', () => {
  const assets = [{ name: 'MCAT-Ascend-Setup.exe' }, { name: 'MCAT-Ascend.exe' }, { name: 'MCAT-Ascend.dmg' }, { name: 'MCAT-Ascend-macos' }];
  assert.equal(pickAsset(assets, 'win32').name, 'MCAT-Ascend.exe');
  assert.equal(pickAsset([assets[0]], 'win32'), undefined);
  assert.equal(pickAsset(assets, 'darwin').name, 'MCAT-Ascend-macos');
});
