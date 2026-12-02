// Builds a single-file executable with Node SEA: bundle → blob (with web UI + starter vault as assets) → inject into a copy of node.
// Usage: node scripts/build-sea.mjs  (output: dist/MCAT-Ascend[.exe], dist/MCAT-Ascend-macos on macOS). Run on the target OS.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { readDirFiles } from '../server/app.js';

const win = process.platform === 'win32';
const npx = win ? 'npx.cmd' : 'npx';
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit', shell: win });
fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist');

run(npx, ['--yes', 'esbuild@0.24.0', 'server/sea-entry.cjs', '--bundle', '--platform=node', '--format=cjs', '--target=node22',
  '--outfile=dist/ascend.cjs', '--log-level=warning', '--log-override:empty-import-meta=silent']);

const assets = {};
for (const f of fs.readdirSync('web', { recursive: true })) {
  const abs = path.resolve('web', f);
  if (fs.statSync(abs).isFile()) assets['web/' + f.split(path.sep).join('/')] = abs;
}
fs.writeFileSync('dist/vault.json', JSON.stringify(readDirFiles(path.resolve('vault'))));
assets['vault.json'] = path.resolve('dist/vault.json');
assets['package.json'] = path.resolve('package.json');
// The Chrome extension ships inside the app so an app update also updates the extension.
const extFiles = [];
for (const f of fs.readdirSync('extension', { recursive: true })) {
  const abs = path.resolve('extension', f);
  if (fs.statSync(abs).isFile()) { const rel = f.split(path.sep).join('/'); assets['extension/' + rel] = abs; extFiles.push(rel); }
}
// the shipped extension always carries the app's version, so the extension can tell when the app is newer
const manifest = JSON.parse(fs.readFileSync('extension/manifest.json', 'utf8'));
manifest.version = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;
fs.writeFileSync('dist/ext-manifest.json', JSON.stringify(manifest, null, 2));
assets['extension/manifest.json'] = path.resolve('dist/ext-manifest.json');
fs.writeFileSync('dist/extension-files.json', JSON.stringify(extFiles));
assets['extension-files.json'] = path.resolve('dist/extension-files.json');
fs.writeFileSync('dist/sea-config.json', JSON.stringify({ main: 'dist/ascend.cjs', output: 'dist/sea-prep.blob', disableExperimentalSEAWarning: true, useCodeCache: false, assets }));
run(process.execPath, ['--experimental-sea-config', 'dist/sea-config.json']);

const exe = path.join('dist', win ? 'MCAT-Ascend.exe' : process.platform === 'darwin' ? 'MCAT-Ascend-macos' : 'MCAT-Ascend');
fs.copyFileSync(process.execPath, exe);
if (process.platform === 'darwin') run('codesign', ['--remove-signature', exe]); // required before injecting into a Mach-O
const args = ['--yes', 'postject@1.0.0-alpha.6', exe, 'NODE_SEA_BLOB', 'dist/sea-prep.blob', '--sentinel-fuse', 'NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2'];
if (process.platform === 'darwin') args.push('--macho-segment-name', 'NODE_SEA');
run(npx, args);
if (!win) fs.chmodSync(exe, 0o755);
if (process.platform === 'darwin') run('codesign', ['--force', '--sign', '-', '--entitlements', 'build/entitlements.mac.plist', exe]); // ad-hoc re-sign with JIT entitlements (V8 needs them on macOS)
console.log('built', exe, (fs.statSync(exe).size / 1e6).toFixed(1) + ' MB');
