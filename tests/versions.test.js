import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const json = p => JSON.parse(read(p));

test('every shipped component carries the same version as package.json', () => {
  const v = json('package.json').version;
  assert.match(v, /^\d+\.\d+\.\d+$/);
  const cargo = /^\[package\][\s\S]*?^version\s*=\s*"([^"]+)"/m.exec(read('desktop/src-tauri/Cargo.toml'))?.[1];
  const lock = /name = "mcat-ascend-desktop"\s*\nversion = "([^"]+)"/.exec(read('desktop/src-tauri/Cargo.lock'))?.[1];
  assert.deepEqual({
    extension: json('extension/manifest.json').version,
    desktop_package: json('desktop/package.json').version,
    tauri_conf: json('desktop/src-tauri/tauri.conf.json').version,
    cargo_toml: cargo,
    cargo_lock: lock,
  }, { extension: v, desktop_package: v, tauri_conf: v, cargo_toml: v, cargo_lock: v });
});
