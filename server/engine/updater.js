// Self-update for the packaged exe (Windows .exe, macOS Mach-O binary). On launch: ask GitHub for the latest release; if newer, download the exe next to
// the current one, verify size (and sha256 when GitHub publishes a digest), then swap files. Windows lets a running exe be
// renamed, so: current → .old, new → current. The new version runs on next launch; .old is kept for rollback.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const REPO = 'Drewzyy/mcunt';

export function compareVersions(a, b) {
  const pa = String(a).replace(/^v/, '').split('.').map(Number), pb = String(b).replace(/^v/, '').split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0) ? 1 : -1;
  return 0;
}

/** Pick the release asset for a platform: Windows → *.exe, macOS → exactly "MCAT-Ascend-macos". */
export function pickAsset(assets, platform = process.platform) {
  // exact name first: releases also carry the desktop installer (MCAT-Ascend-Setup.exe), which must never replace the standalone exe
  if (platform === 'win32') return (assets || []).find(a => a.name === 'MCAT-Ascend.exe') || (assets || []).find(a => /\.exe$/i.test(a.name) && !/setup/i.test(a.name));
  if (platform === 'darwin') return (assets || []).find(a => a.name === 'MCAT-Ascend-macos');
  return undefined;
}

/** Magic-byte check: Windows PE ("MZ"), macOS Mach-O 64-bit little-endian (cf fa ed fe) or fat/universal (ca fe ba be). */
export function validateExecutable(buf, platform = process.platform) {
  if (platform === 'win32') return buf.length > 2 && buf.subarray(0, 2).toString('latin1') === 'MZ';
  if (platform === 'darwin') { const m = buf.subarray(0, 4).toString('hex'); return buf.length > 4 && (m === 'cffaedfe' || m === 'cafebabe'); }
  return false;
}

export async function checkForUpdate(current, { fetchImpl = fetch, repo = REPO, platform = process.platform } = {}) {
  const r = await fetchImpl(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { accept: 'application/vnd.github+json', 'user-agent': 'mcat-ascend-updater' } });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  const rel = await r.json();
  const asset = pickAsset(rel.assets, platform);
  return { current, latest: rel.tag_name, newer: compareVersions(rel.tag_name, current) > 0, notes: rel.body || '', url: rel.html_url,
    asset: asset ? { name: asset.name, size: asset.size, url: asset.browser_download_url, sha256: /^sha256:([0-9a-f]{64})$/.exec(asset.digest || '')?.[1] || null } : null };
}

/** Download + verify + swap. Returns {applied, version}. Never touches the data folder. */
export async function stageUpdate(info, exePath, { fetchImpl = fetch, platform = process.platform } = {}) {
  if (!info.newer || !info.asset) return { applied: false, reason: 'no newer exe' };
  const dir = path.dirname(exePath), base = path.basename(exePath, '.exe'), ext = platform === 'win32' ? '.exe' : '';
  const tmp = path.join(dir, `${base}.download`), old = path.join(dir, `${base}.old${ext}`);
  const r = await fetchImpl(info.asset.url, { headers: { 'user-agent': 'mcat-ascend-updater' } });
  if (!r.ok) throw new Error(`download failed: ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length !== info.asset.size) throw new Error(`size mismatch (${buf.length} vs ${info.asset.size})`);
  if (info.asset.sha256 && crypto.createHash('sha256').update(buf).digest('hex') !== info.asset.sha256) throw new Error('checksum mismatch');
  if (!validateExecutable(buf, platform)) throw new Error(platform === 'darwin' ? 'download is not a macOS executable' : 'download is not a Windows executable');
  fs.writeFileSync(tmp, buf);
  if (platform === 'darwin') fs.chmodSync(tmp, 0o755);
  try { fs.rmSync(old, { force: true }); } catch {}
  fs.renameSync(exePath, old);
  try { fs.renameSync(tmp, exePath); } catch (e) { fs.renameSync(old, exePath); throw e; } // roll back
  return { applied: true, version: info.latest, previous: old };
}
