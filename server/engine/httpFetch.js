// Minimal fetch() built on node:http/https. Node's built-in fetch (undici) needs WebAssembly, which is
// unavailable when V8 runs with --jitless (how the engine runs on macOS 27, see DECISIONS.md). Covers what
// the engine uses: method, headers, string/Buffer body, redirects, ok/status/headers, json/text/arrayBuffer.
import http from 'node:http';
import https from 'node:https';

export function httpFetch(url, opts = {}, redirects = 5) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === 'https:' ? https : http;
    const headers = { ...(opts.headers || {}) };
    const body = opts.body == null ? null : Buffer.isBuffer(opts.body) ? opts.body : Buffer.from(String(opts.body));
    if (body && !Object.keys(headers).some(k => k.toLowerCase() === 'content-length')) headers['content-length'] = body.length;
    const req = lib.request(u, { method: opts.method || 'GET', headers, signal: opts.signal }, res => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirects > 0) {
        res.resume();
        const next = new URL(res.headers.location, u).toString();
        const keep = res.statusCode === 307 || res.statusCode === 308;
        return resolve(httpFetch(next, keep ? opts : { ...opts, method: 'GET', body: undefined }, redirects - 1));
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('error', reject);
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        resolve({
          ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, url: u.toString(),
          headers: { get: k => { const v = res.headers[String(k).toLowerCase()]; return v == null ? null : [].concat(v).join(', '); } },
          text: async () => buf.toString('utf8'),
          json: async () => JSON.parse(buf.toString('utf8')),
          arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length),
        });
      });
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

/** Use the built-in fetch when it works; fall back to httpFetch when WebAssembly is unavailable (jitless). */
export function installFetchFallback() {
  if (typeof WebAssembly === 'undefined') globalThis.fetch = httpFetch;
}
