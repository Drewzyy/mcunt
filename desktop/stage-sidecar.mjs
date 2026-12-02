// Copies the SEA engine built by scripts/build-sea.mjs to the name Tauri's externalBin requires:
// src-tauri/binaries/mcat-ascend-engine-<target-triple>[.exe]. Usage: node desktop/stage-sidecar.mjs [--placeholder]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const triple = /^host: (.+)$/m.exec(execFileSync('rustc', ['-vV'], { encoding: 'utf8' }))[1].trim();
const win = process.platform === 'win32';
const src = path.join(root, 'dist', win ? 'MCAT-Ascend.exe' : process.platform === 'darwin' ? 'MCAT-Ascend-macos' : 'MCAT-Ascend');
const out = path.join(root, 'desktop', 'src-tauri', 'binaries', `mcat-ascend-engine-${triple}${win ? '.exe' : ''}`);
fs.mkdirSync(path.dirname(out), { recursive: true });
if (process.argv.includes('--placeholder') && !fs.existsSync(src)) { fs.writeFileSync(out, ''); console.log('placeholder', out); }
else { fs.copyFileSync(src, out); fs.chmodSync(out, 0o755); console.log('staged', out, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB'); }
