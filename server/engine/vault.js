// Obsidian vault <-> local FTS index. Markdown files stay authoritative; the index is disposable.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { tx } from '../db.js';

export function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { data: {}, body: text };
  const data = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const li = /^\s+-\s+(.*)$/.exec(line);
    if (li && key) { (data[key] ||= []).push(unq(li[1])); continue; }
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    key = kv[1];
    const v = kv[2].trim();
    if (v === '') data[key] = [];
    else if (v.startsWith('[') && v.endsWith(']')) data[key] = v.slice(1, -1).split(',').map(s => unq(s.trim())).filter(Boolean);
    else data[key] = unq(v);
  }
  return { data, body: text.slice(m[0].length) };
}
const unq = s => s.replace(/^["']|["']$/g, '');

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else if (e.name.endsWith('.md')) yield p;
  }
}

/** Incremental: only re-indexes files whose content hash changed; drops deleted files. */
export function indexVault(db, vaultDir) {
  if (!vaultDir || !fs.existsSync(vaultDir)) throw new Error(`vault not found: ${vaultDir}`);
  const seen = new Set(); let changed = 0;
  tx(db, () => {
    const get = db.prepare('SELECT hash FROM vault_note WHERE path=?');
    for (const abs of walk(vaultDir)) {
      const rel = path.relative(vaultDir, abs).split(path.sep).join('/');
      if (rel.startsWith('Templates/') || rel.startsWith('MCAT Ascend Sync/')) continue;
      seen.add(rel);
      const text = fs.readFileSync(abs, 'utf8');
      const hash = crypto.createHash('sha1').update(text).digest('hex');
      if (get.get(rel)?.hash === hash) continue;
      const { data, body } = parseFrontmatter(text);
      const title = data.title || /^#\s+(.+)$/m.exec(body)?.[1] || path.basename(rel, '.md');
      const links = [...body.matchAll(/\[\[([^\]|#]+)/g)].map(x => x[1].trim());
      db.prepare(`INSERT INTO vault_note(path,id,title,subject,topic,knowledge_type,verification,aamc,links,hash,mtime,indexed_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,datetime('now'))
        ON CONFLICT(path) DO UPDATE SET id=excluded.id,title=excluded.title,subject=excluded.subject,topic=excluded.topic,knowledge_type=excluded.knowledge_type,
        verification=excluded.verification,aamc=excluded.aamc,links=excluded.links,hash=excluded.hash,mtime=excluded.mtime,indexed_at=excluded.indexed_at`)
        .run(rel, data.id || null, title, data.subject || null, data.topic || null, data.knowledge_type || null, data.verification || 'unverified',
          [].concat(data.aamc || []).join(','), JSON.stringify(links), hash, fs.statSync(abs).mtimeMs);
      db.prepare('DELETE FROM vault_fts WHERE path=?').run(rel);
      db.prepare('INSERT INTO vault_fts(path,title,body) VALUES (?,?,?)').run(rel, title, body);
      if (data.concept) db.prepare("UPDATE concept SET vault_path=?, verification=? WHERE id=?").run(rel, data.verification === 'verified' ? 'verified' : 'drafted', data.concept);
      changed++;
    }
    for (const { path: p } of db.prepare('SELECT path FROM vault_note').all()) if (!seen.has(p)) {
      db.prepare('DELETE FROM vault_note WHERE path=?').run(p); db.prepare('DELETE FROM vault_fts WHERE path=?').run(p);
    }
  });
  return { indexed: seen.size, changed };
}

export function searchVault(db, q, limit = 5) {
  const terms = String(q).toLowerCase().match(/[a-z0-9]{2,}/g) || [];
  const stop = new Set(['the', 'is', 'a', 'an', 'of', 'and', 'or', 'to', 'in', 'why', 'what', 'how', 'does', 'do', 'isn', 'this', 'that', 'it', 'for', 'on', 'with', 'are', 'be', 'not', 'can', 'my', 'me', 'explain', 'eli5']);
  const use = terms.filter(t => !stop.has(t));
  if (!use.length) return [];
  const match = use.map(t => `"${t}"*`).join(' OR ');
  return db.prepare(`SELECT f.path, n.title, n.verification, n.subject, snippet(vault_fts, 2, '«', '»', ' … ', 24) snippet, bm25(vault_fts, 0, 8, 1) score
    FROM vault_fts f JOIN vault_note n ON n.path=f.path WHERE vault_fts MATCH ? ORDER BY score LIMIT ?`).all(match, limit);
}

export function readNote(vaultDir, rel) {
  const abs = path.resolve(vaultDir, rel);
  if (!abs.startsWith(path.resolve(vaultDir) + path.sep)) throw new Error('path escapes vault');
  return fs.readFileSync(abs, 'utf8');
}

/** Write a new note; refuses to overwrite an existing file (never silently clobber manual notes). */
export function writeNewNote(vaultDir, rel, content) {
  const abs = path.resolve(vaultDir, rel);
  if (!abs.startsWith(path.resolve(vaultDir) + path.sep) || !abs.endsWith('.md')) throw new Error('invalid note path');
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, { flag: 'wx' });
  return rel;
}

export function coverage(db) {
  return db.prepare(`SELECT t.section, t.id topic, t.name, count(c.id) concepts, sum(c.verification='verified') verified, sum(c.verification='drafted') drafted
    FROM topic t LEFT JOIN concept c ON c.topic_id=t.id GROUP BY t.id ORDER BY t.section, t.id`).all();
}

/** Copy starter notes into a vault; never overwrites existing files. Returns count added. */
export function seedVault(vaultDir, files) {
  let n = 0;
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.resolve(vaultDir, rel);
    if (!abs.startsWith(path.resolve(vaultDir) + path.sep) || fs.existsSync(abs)) continue;
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, { flag: 'wx' }); n++;
  }
  return n;
}
