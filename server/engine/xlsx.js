// Minimal, dependency-free .xlsx reader: zip (central directory) → workbook/sheets/sharedStrings XML → cell grid.
// Reads cached values (data_only); never evaluates formulas. Treats the file as untrusted input.
import zlib from 'node:zlib';

const MAX_ENTRY = 64 * 1024 * 1024; // zip-bomb guard per entry
const MAX_FILE = 30 * 1024 * 1024;

/**
 * Read a zip's central directory; entries are inflated lazily and only when asked for.
 * Limits (defaults suit spreadsheets; the Anki importer passes larger ones): maxFile = whole archive, maxEntry = one entry's
 * uncompressed size, maxEntries = number of entries, maxRatio = refuse entries that claim to expand more than this (zip bombs).
 */
export function unzip(buf, { maxFile = MAX_FILE, maxEntry = MAX_ENTRY, maxEntries = 100_000, maxRatio = 1500 } = {}) {
  if (buf.length > maxFile) throw new Error('file too large');
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('not a zip/xlsx file');
  const count = buf.readUInt16LE(eocd + 10), cdOffset = buf.readUInt32LE(eocd + 16);
  if (count > maxEntries) throw new Error('zip has too many entries');
  const files = new Map();
  let p = cdOffset;
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('corrupt zip directory');
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), usize = buf.readUInt32LE(p + 24);
    const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32), lho = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    p += 46 + nlen + xlen + clen;
    if (buf.readUInt32LE(lho) !== 0x04034b50) throw new Error('corrupt zip entry');
    const start = lho + 30 + buf.readUInt16LE(lho + 26) + buf.readUInt16LE(lho + 28); // local header lengths can differ from central
    const data = buf.subarray(start, start + csize);
    // Limits apply when an entry is read, so a large unrelated entry (e.g. a video inside an .apkg) never blocks the one we need.
    const guard = () => { if (usize > maxEntry) throw new Error(`entry too large: ${name}`); if (usize > 1024 * 1024 && csize > 0 && usize / csize > maxRatio) throw new Error(`suspicious compression ratio: ${name}`); };
    files.set(name, () => (guard(), method === 0 ? data : method === 8 ? zlib.inflateRawSync(data, { maxOutputLength: maxEntry }) : (() => { throw new Error(`unsupported compression in ${name}`); })()));
  }
  return { has: n => files.has(n), names: () => [...files.keys()], bytes: n => { const f = files.get(n); if (!f) throw new Error(`missing ${n}`); return f(); }, text: n => { const f = files.get(n); if (!f) throw new Error(`missing ${n}`); return f().toString('utf8'); } };
}

const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[e.toLowerCase()]);
const textOf = xml => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m => decode(m[1])).join(''); // joins rich-text runs
const attr = (tag, a) => new RegExp(`\\s${a}="([^"]*)"`).exec(tag)?.[1];

export function colIndex(ref) { let n = 0; for (const ch of /^[A-Z]+/.exec(ref)[0]) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; }

/** Returns { date1904, sheetNames, sheet(name) → rows: Array<Array<string|number|null>> } */
export function readWorkbook(buf) {
  const z = unzip(buf);
  const wb = z.text('xl/workbook.xml');
  const date1904 = /<workbookPr[^>]*date1904="(1|true)"/.test(wb);
  const rels = z.text('xl/_rels/workbook.xml.rels');
  const target = {};
  for (const m of rels.matchAll(/<Relationship\b[^>]*>/g)) target[attr(m[0], 'Id')] = attr(m[0], 'Target');
  const sheets = [...wb.matchAll(/<sheet\b[^>]*>/g)].map(m => ({ name: decode(attr(m[0], 'name')), rid: attr(m[0], 'r:id') }));
  const shared = z.has('xl/sharedStrings.xml') ? [...z.text('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => textOf(m[1])) : [];
  function sheet(name) {
    const s = sheets.find(x => x.name === name);
    if (!s) return null;
    let path = target[s.rid].replace(/^\//, '');
    if (!path.startsWith('xl/')) path = 'xl/' + path;
    const xml = z.text(path), rows = [];
    for (const rm of xml.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>/g)) {
      const r = +attr(rm[0], 'r') - 1, row = rows[r] = [];
      for (const cm of rm[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const ref = attr(' ' + cm[1], 'r'), type = attr(' ' + cm[1], 't'), inner = cm[2] || '';
        const v = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
        let val = null;
        if (type === 's') val = v != null ? shared[+v] ?? null : null;
        else if (type === 'inlineStr') val = textOf(inner);
        else if (type === 'str' || type === 'e') val = v != null ? decode(v) : null;
        else if (type === 'b') val = v === '1';
        else if (v != null) val = +v;
        row[colIndex(ref)] = val;
      }
    }
    return Array.from(rows, r => r || []);
  }
  return { date1904, sheetNames: sheets.map(s => s.name), sheet };
}

/** Excel serial → ISO date (YYYY-MM-DD). */
export function serialToDate(serial, date1904 = false) {
  const ms = Date.UTC(date1904 ? 1904 : 1899, date1904 ? 0 : 11, date1904 ? 1 : 30) + Math.round(serial * 86400000);
  return new Date(ms).toISOString().slice(0, 10);
}
