import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { withBlock, BEGIN, END } from '../server/engine/arsenalVault.js';
import { createApp, errorStatus } from '../server/app.js';

test('withBlock replaces a clean block and refuses damaged markers', () => {
  const ok = withBlock(`mine\n${BEGIN}\nold\n${END}\nafter`, 'new', '');
  assert.match(ok, /mine/); assert.match(ok, /after/); assert.match(ok, /new/); assert.doesNotMatch(ok, /old/);
  assert.throws(() => withBlock(`mine\n${BEGIN}\nno end here`, 'new', ''), /markers are damaged/);
  assert.throws(() => withBlock(`${BEGIN}\na\n${END}\n${END}`, 'new', ''), /markers are damaged/);
});

test('API rejects JSON bodies that are not objects with 400', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cleanup-'));
  const app = createApp({ dataDir: dir, vaultDir: dir, claude: { run: async () => { throw new Error('no'); }, status: async () => ({}) } });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${app.server.address().port}/api/attempts/bulk`;
  try {
    for (const b of ['null', '[1,2]', '3', '{bad']) {
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-ascend-token': app.token }, body: b });
      assert.equal(r.status, 400, b);
    }
  } finally { app.stopSync(); app.server.close(); }
});

test('database constraint failures map to 400, unknown errors stay 500', () => {
  assert.equal(errorStatus(new Error('UNIQUE constraint failed: x.y')), 400);
  assert.equal(errorStatus(new Error('boom')), 500);
  assert.equal(errorStatus(Object.assign(new Error('t'), { kind: 'timeout' })), 504);
});
