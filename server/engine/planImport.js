// Importer for the user's "MCAT Command Center" HTML. Never executes the file: it locates `const NAME =`
// declarations, extracts the following array/object literal with a string-aware bracket matcher, and parses it.

/** Return the source text of the literal assigned to `const name =`, or null. */
export function extractLiteral(src, name) {
  const m = new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*`).exec(src);
  if (!m) return null;
  let i = m.index + m[0].length;
  const open = src[i];
  if (open !== '[' && open !== '{') return null;
  let depth = 0, quote = null;
  for (let j = i; j < src.length; j++) {
    const ch = src[j];
    if (quote) {
      if (ch === '\\') { j++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); if (j < 0) return null; continue; }
    if (ch === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j + 2) + 1; if (j <= 0) return null; continue; }
    if (ch === '[' || ch === '{') depth++;
    else if (ch === ']' || ch === '}') { depth--; if (depth === 0) return src.slice(i, j + 1); }
  }
  return null;
}

/** Parse a JS literal that is JSON or close to it (single quotes, unquoted keys, trailing commas). No eval. */
export function parseLiteral(text) {
  if (text == null) return null;
  try { return JSON.parse(text); } catch {}
  let out = '', i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      let j = i + 1, s = '';
      while (j < text.length && text[j] !== ch) {
        if (text[j] === '\\') { const n = text[j + 1]; s += n === 'n' ? '\n' : n === 't' ? '\t' : n === ch ? ch : n === '\\' ? '\\' : '\\' + n; j += 2; continue; }
        s += text[j++];
      }
      if (ch === '`' && s.includes('${')) throw new Error('template literal with expressions is not data');
      out += JSON.stringify(s); i = j + 1; continue;
    }
    if (ch === '/' && text[i + 1] === '/') { i = text.indexOf('\n', i); if (i < 0) break; continue; }
    if (ch === '/' && text[i + 1] === '*') { i = text.indexOf('*/', i) + 2; continue; }
    const id = /^[A-Za-z_$][\w$]*/.exec(text.slice(i));
    if (id) {
      const w = id[0], rest = text.slice(i + w.length);
      if (/^\s*:/.test(rest)) out += JSON.stringify(w);           // unquoted key
      else if (['true', 'false', 'null'].includes(w)) out += w;
      else throw new Error(`non-literal value "${w}"`);
      i += w.length; continue;
    }
    out += ch; i++;
  }
  out = out.replace(/,(\s*[\]}])/g, '$1');
  return JSON.parse(out);
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "Oct 8", "Jan 26"… → ISO dates. Year starts at startYear and increments when the month goes backwards. */
export function inferDates(labels, startYear) {
  let year = startYear, prev = -1;
  return labels.map(l => {
    const m = /^([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})$/.exec(String(l).trim());
    if (!m) throw new Error(`unrecognised date "${l}"`);
    const mon = MONTHS.indexOf(m[1].toLowerCase());
    if (mon < 0) throw new Error(`unrecognised month in "${l}"`);
    if (prev >= 0 && mon < prev) year++;
    prev = mon;
    return `${year}-${String(mon + 1).padStart(2, '0')}-${String(+m[2]).padStart(2, '0')}`;
  });
}

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Find the exam date from the page title, e.g. "MCAT Command Center — Feb 12, 2027". */
export function examDateFromTitle(src) {
  const t = /<title>([^<]*)<\/title>/i.exec(src)?.[1] || '';
  const m = /([A-Z][a-z]{2})[a-z]*\.?\s+(\d{1,2}),\s*(\d{4})/.exec(t);
  if (!m) return null;
  const mon = MONTHS.indexOf(m[1].toLowerCase());
  return mon < 0 ? null : `${m[3]}-${String(mon + 1).padStart(2, '0')}-${String(+m[2]).padStart(2, '0')}`;
}

/**
 * Parse the Command Center file into a plan. Pure: touches no database.
 * Returns { examDate, startYear, days:[{date, dow, type, phase, note, items:[{label, cat}]}], images:[{mime, data}], moods, warnings }
 */
export function parseCommandCenter(src) {
  if (typeof src !== 'string' || src.length > 30_000_000) throw new Error('file too large or not text');
  const warnings = [];
  const data = parseLiteral(extractLiteral(src, 'DATA'));
  if (!data?.days?.length) throw new Error('no plan found (expected `const DATA = { days: [...] }`)');
  const examDate = examDateFromTitle(src);
  // choose the start year so the final scheduled day lands before the exam
  const labels = data.days.map(d => d.date);
  let startYear = examDate ? +examDate.slice(0, 4) - 1 : new Date().getFullYear();
  let dates = inferDates(labels, startYear);
  if (examDate && dates.at(-1) > examDate) { startYear--; dates = inferDates(labels, startYear); }
  if (examDate && dates.at(-1) > examDate) throw new Error('schedule runs past the exam date in the title');
  let dowMismatch = 0;
  const days = data.days.map((d, i) => {
    const real = DOW[new Date(dates[i] + 'T12:00:00Z').getUTCDay()];
    if (d.dow && d.dow.slice(0, 3) !== real) dowMismatch++;
    return { date: dates[i], dow: real, type: d.type || '', phase: d.phase || '', note: d.note || '',
      items: (d.items || []).filter(it => it && it.label).map(it => ({ label: String(it.label).slice(0, 500), cat: String(it.cat || 'other').slice(0, 30) })) };
  });
  if (dowMismatch) warnings.push(`${dowMismatch} day(s) list a weekday that doesn't match the inferred date`);

  const images = [];
  const imgs = parseLiteral(extractLiteral(src, 'SQUIRTLE_IMGS')) || [];
  for (const im of [].concat(imgs)) {
    const s = typeof im === 'string' ? im : im?.src || im?.url || im?.img;
    const mm = /^data:image\/(png|jpeg|jpg|gif|webp);base64,([A-Za-z0-9+/=]+)$/.exec(s || '');
    if (mm) images.push({ mime: 'image/' + (mm[1] === 'jpg' ? 'jpeg' : mm[1]), data: mm[2] });
  }
  let moods = null;
  try { moods = parseLiteral(extractLiteral(src, 'MOODS')); } catch (e) { warnings.push('coach moods not readable: ' + e.message); }
  let rollover = null;
  try { rollover = parseLiteral(extractLiteral(src, 'ROLLOVER_CATS')); } catch {}
  const storeKey = /STORE_KEY\s*=\s*['"]([^'"]+)['"]/.exec(src)?.[1] || null;
  return { examDate, startYear, days, images, moods, rollover, storeKey, warnings };
}
