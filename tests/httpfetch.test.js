import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { httpFetch } from '../server/engine/httpFetch.js';

test('httpFetch (used when WebAssembly is unavailable, e.g. --jitless on macOS) handles JSON POST, redirects and binary', async () => {
  const srv = http.createServer((req, res) => {
    if (req.url === '/redir') { res.writeHead(302, { location: '/bin' }); return res.end(); }
    if (req.url === '/bin') { res.writeHead(200, { 'content-type': 'application/octet-stream' }); return res.end(Buffer.from([1, 2, 3])); }
    let b = ''; req.on('data', c => (b += c)); req.on('end', () => { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ method: req.method, got: JSON.parse(b || '{}') })); });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  try {
    const r = await httpFetch(base + '/echo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'version' }) });
    assert.equal(r.ok, true); assert.deepEqual(await r.json(), { method: 'POST', got: { action: 'version' } });
    const b = await httpFetch(base + '/redir');
    assert.deepEqual([...new Uint8Array(await b.arrayBuffer())], [1, 2, 3]);
    assert.equal(b.headers.get('content-type'), 'application/octet-stream');
    await assert.rejects(httpFetch('http://127.0.0.1:1/'));
  } finally { srv.close(); }
});

test('httpFetch (jitless path) returns the body of error pages and honours an abort signal, as the Video Library link check needs', async () => {
  const srv = http.createServer((req, res) => {
    if (req.url === '/gone') { res.writeHead(404, { 'content-type': 'text/html' }); return res.end('<title>Not found</title>'); }
    if (req.url === '/slow') return; // never answers
    res.writeHead(200); res.end('<title>ok</title>');
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  try {
    const g = await httpFetch(base + '/gone');
    assert.equal(g.ok, false); assert.equal(g.status, 404); assert.match(await g.text(), /Not found/);
    await assert.rejects(httpFetch(base + '/slow', { signal: AbortSignal.timeout(150) }));
  } finally { srv.closeAllConnections?.(); srv.close(); }
});
