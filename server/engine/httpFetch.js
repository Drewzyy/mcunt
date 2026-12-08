// Minimal fetch() built on node:http/https. Node's built-in fetch (undici) needs WebAssembly, which is
// unavailable when V8 runs with --jitless (how the engine runs on macOS 27, see DECISIONS.md). Covers what
// the engine uses: method, headers, string/Buffer body, redirects, ok/status/headers, json/text/arrayBuffer.
import http from 'node:http';
import https from 'node:https';
import tls from 'node:tls';

const DEFAULT_UA = 'MCATAscend (node-http)'; // undici sends one; many CDNs (Discord's included) answer 403 to a request with none

// HTTPS_PROXY / https_proxy (and NO_PROXY) support. Built-in fetch ignores these too, but a user whose network needs a proxy is otherwise stuck.
function proxyFor(u) {
  const raw = process.env.HTTPS_PROXY || process.env.https_proxy; if (!raw || u.protocol !== 'https:') return null;
  const no = (process.env.NO_PROXY || process.env.no_proxy || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
  const h = u.hostname.toLowerCase();
  if (no.some(x => x === '*' || h === x.replace(/^\./, '') || h.endsWith('.' + x.replace(/^\./, '')))) return null;
  try { return new URL(raw.includes('://') ? raw : 'http://' + raw); } catch { return null; }
}
class TunnelAgent extends https.Agent {
  constructor(proxy) { super({ keepAlive: false }); this.proxy = proxy; }
  createConnection(o, cb) {
    const p = this.proxy, headers = {};
    if (p.username) headers['proxy-authorization'] = 'Basic ' + Buffer.from(`${decodeURIComponent(p.username)}:${decodeURIComponent(p.password)}`).toString('base64');
    const port = o.port || 443, host = o.host || o.hostname;
    const r = http.request({ host: p.hostname, port: p.port || 80, method: 'CONNECT', path: `${host}:${port}`, headers: { host: `${host}:${port}`, ...headers } });
    r.on('connect', (res, socket) => {
      if (res.statusCode !== 200) { socket.destroy(); return cb(new Error(`proxy refused the tunnel (HTTP ${res.statusCode})`)); }
      cb(null, tls.connect({ socket, servername: o.servername || host }));
    });
    r.on('error', e => cb(new Error(`proxy unreachable: ${e.message}`)));
    r.end();
  }
}

export function httpFetch(url, opts = {}, redirects = 5) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === 'https:' ? https : http;
    const headers = { ...(opts.headers || {}) };
    if (!Object.keys(headers).some(k => k.toLowerCase() === 'user-agent')) headers['user-agent'] = DEFAULT_UA;
    const proxy = proxyFor(u);
    const body = opts.body == null ? null : Buffer.isBuffer(opts.body) ? opts.body : Buffer.from(String(opts.body));
    if (body && !Object.keys(headers).some(k => k.toLowerCase() === 'content-length')) headers['content-length'] = body.length;
    const req = lib.request(u, { method: opts.method || 'GET', headers, signal: opts.signal, ...(proxy ? { agent: new TunnelAgent(proxy) } : {}) }, res => {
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
