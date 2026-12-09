// Obsidian notes for the user's arsenal. App-generated text lives between BEGIN/END markers; on regeneration only that block is replaced,
// anything the user wrote outside it is preserved. A missing file is created. A file without markers gets the block appended.
import fs from 'node:fs';
import path from 'node:path';
import { getArsenal, getStrategies, STRAT_KEYS, STRAT_LABEL } from './arsenal.js';
import { indexVault } from './vault.js';

export const BEGIN = '<!-- ascend:begin -->';
export const END = '<!-- ascend:end -->';
const safe = n => String(n).replace(/[\\/:*?"<>|#^[\]]/g, '-').replace(/\s+/g, ' ').trim().slice(0, 100) || 'Resource';

/** Replace (or add) the generated block in `text`. Pure. */
export function withBlock(text, block, header) {
  const wrapped = `${BEGIN}\n${block.trim()}\n${END}`;
  const b = text.indexOf(BEGIN), e = text.indexOf(END, b + 1);
  if (b >= 0 && e > b && text.indexOf(BEGIN, b + 1) < 0 && text.indexOf(END, e + 1) < 0) return text.slice(0, b) + wrapped + text.slice(e + END.length);
  // A stray or duplicated marker means the user edited the block. Leave the note alone rather than guess which text is ours.
  if (b >= 0 || text.includes(END)) throw new Error('ascend markers are damaged in this note; fix or remove them by hand');
  if (!text.trim()) return `${header}\n\n${wrapped}\n`;
  return text.replace(/\s*$/, '\n\n') + wrapped + '\n';
}

function upsert(vaultDir, rel, block, header) {
  const abs = path.resolve(vaultDir, rel);
  if (!abs.startsWith(path.resolve(vaultDir) + path.sep)) throw new Error('invalid note path');
  let cur = ''; try { cur = fs.readFileSync(abs, 'utf8'); } catch {}
  const next = withBlock(cur, block, header);
  if (next === cur) return false;
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const tmp = abs + '.ascend-tmp';
  fs.writeFileSync(tmp, next); fs.renameSync(tmp, abs);
  return true;
}

const fm = (title, extra = '') => `---\ntitle: "${title.replace(/"/g, "'")}"\nknowledge_type: resource\nsource: mcat-ascend\n${extra}---\n\n# ${title}`;
const pct = (a, b) => b ? `${Math.round(a / b * 100)}%` : '';

function linkText(l) {
  if (!l) return null;
  return l.state === 'unverified' ? `${l.url} (UNVERIFIED: ${l.reason})` : `${l.url} (not checked by the app)`;
}

/** Write Resources/*.md, Resources/My Arsenal.md and Question Strategies/Timing and Advice.md. Returns paths written. */
export function writeArsenalNotes(db, vaultDir, now = new Date()) {
  if (!vaultDir || !fs.existsSync(vaultDir)) return { written: [], skipped: 'no vault' };
  const a = getArsenal(db, now), st = getStrategies(db);
  const written = [];
  const put = (rel, block, header) => { if (upsert(vaultDir, rel, block, header)) written.push(rel); };
  if (a.has_data) {
    const index = ['Your resources, with progress derived from your plan and logged questions (nothing here is typed in by hand).', ''];
    for (const g of a.groups) {
      const exp = g.expires_on ? `Access ends ${g.expires_on} (${g.days_left < 0 ? 'EXPIRED' : g.days_left + ' days left'})${g.level === 'critical' ? ' - less than 30 days' : ''}` : '';
      index.push(`## ${g.title}`, ...(exp ? [exp] : []), '');
      for (const r of g.rows) {
        const prog = r.plan.tracked ? `${r.plan.done}/${r.plan.total} planned tasks` : 'no plan items matched';
        index.push(`- [[Resources/${safe(r.name)}|${r.name}]]${r.status ? ` · ${r.status}` : ''} · ${prog}`);
      }
      index.push('');
    }
    index.push('## Links', '', ...a.links.map(l => `- ${l.key}: ${linkText(l)}`), '', '[[Question Strategies/Timing and Advice|Timing and advice]]');
    put('Resources/My Arsenal.md', index.join('\n'), fm('My Arsenal'));
    for (const g of a.groups) for (const r of g.rows) {
      const L = [];
      L.push(`- Provider: ${g.provider}`, `- Status (from your plan file): ${r.status || 'n/a'}`);
      if (g.expires_on) L.push(`- Access expires: ${g.expires_on} (${g.days_left < 0 ? 'expired' : g.days_left + ' days left'})${g.level === 'critical' ? ' — LESS THAN 30 DAYS' : ''}`);
      if (r.detail) L.push(`- What: ${r.detail}`);
      if (r.phase) L.push(`- Scheduled: ${r.phase}`);
      if (r.target) L.push(`- Goal: ${r.target}`);
      L.push('', '### Progress (derived)');
      if (r.plan.tracked) {
        L.push(`- Planned tasks done: ${r.plan.done}/${r.plan.total} (${pct(r.plan.done, r.plan.total)})`);
        if (r.plan.qs_planned) L.push(`- Planned questions done: ${r.plan.qs_done}/${r.plan.qs_planned}`);
        if (r.plan.overdue) L.push(`- Overdue tasks: ${r.plan.overdue}`);
        if (r.pace.per_day != null) L.push(`- Pace needed before expiry: ${r.pace.per_day} tasks/day${r.pace.qs_per_day ? ` (${r.pace.qs_per_day} questions/day)` : ''}`);
        if (r.pace.scheduled_after_expiry) L.push(`- ${r.pace.scheduled_after_expiry} unfinished tasks are scheduled after the expiry date`);
      } else L.push('- No plan items match this resource, so there is no progress to show.');
      if (r.score) L.push(`- Logged score: ${r.score} (${r.score_date})`);
      if (r.cards) L.push(`- Anki cards synced in a matching deck: ${r.cards.count}`);
      const lg = g.logged.map(x => `${x.source} ${x.correct}/${x.n} correct`).join(', ');
      if (lg && r.kind === 'qbank') L.push(`- Questions logged in the app (${g.title}): ${lg}`);
      if (r.link) L.push('', `Link: ${linkText(r.link)}`);
      L.push('', 'Back to [[Resources/My Arsenal|My Arsenal]].');
      put(`Resources/${safe(r.name)}.md`, L.join('\n'), fm(r.name));
    }
  }
  if (st.advice.length || st.cars_timing.length || st.sci_timing.length || STRAT_KEYS.some(k => st.notes[k].body.trim())) {
    const L = [];
    const grid = (title, rows) => { if (rows.length) L.push(`## ${title}`, '', ...rows.map(r => `- **${r.k}**: ${r.v}`), ''); };
    grid('CARS timing', st.cars_timing); grid('Science sections timing', st.sci_timing);
    if (st.advice.length) L.push('## Targeted advice', '', ...st.advice.flatMap(x => [`### ${x.topic}`, x.text, '']));
    const mine = STRAT_KEYS.filter(k => st.notes[k].body.trim());
    if (mine.length) L.push('## My notes', '', ...mine.flatMap(k => [`### ${STRAT_LABEL[k]}`, st.notes[k].body.trim(), '']));
    put('Question Strategies/Timing and Advice.md', L.join('\n'), fm('Timing and Advice'));
  }
  if (written.length) try { indexVault(db, vaultDir); } catch {}
  return { written };
}
