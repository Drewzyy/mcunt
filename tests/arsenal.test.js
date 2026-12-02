import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import { parseCommandCenter, parseSectionTitle } from '../server/engine/planImport.js';
import { importCommandCenter, importProgress, setItemDone } from '../server/engine/plan.js';
import { getArsenal, classifyLink, phaseRange, getStrategies, saveStratNote, resourceLine, importArsenal } from '../server/engine/arsenal.js';
import { writeArsenalNotes, withBlock, BEGIN, END } from '../server/engine/arsenalVault.js';
import { buildCandidates } from '../server/engine/missions.js';
import { buildContext } from '../server/engine/tutor.js';
import { writeSyncFile, importSyncFiles } from '../server/engine/sync.js';
import { searchVault, indexVault } from '../server/engine/vault.js';

const FIXTURE = fs.readFileSync(new URL('./fixtures/command-center.html', import.meta.url), 'utf8');
const fresh = () => { const db = openDb(':memory:'); seedCurriculum(db); return db; };
const tmp = p => fs.mkdtempSync(path.join(os.tmpdir(), p));
const NOW = new Date(2026, 11, 31, 12); // local noon, Dec 31 2026
const row = (a, name) => a.groups.flatMap(g => g.rows).find(r => r.name === name);

test('section titles give provider and expiry date', () => {
  assert.deepEqual(parseSectionTitle('AAMC Official Prep (expires Dec 31, 2026)'), { provider: 'AAMC Official Prep', expires_on: '2026-12-31' });
  assert.deepEqual(parseSectionTitle('UWorld MCAT'), { provider: 'UWorld MCAT', expires_on: null });
  assert.equal(parseSectionTitle('X (expires Foo 3, 2026)').expires_on, null);
});

test('resources, strategies and links are parsed and stored; re-import neither duplicates nor changes anything', () => {
  const p = parseCommandCenter(FIXTURE);
  assert.equal(p.resources.length, 6); assert.equal(p.strategies.advice.length, 2); assert.equal(Object.keys(p.links).length, 5);
  const db = fresh();
  const r1 = importCommandCenter(db, FIXTURE, {});
  assert.deepEqual(r1.arsenal, { resources: 6, resources_changed: 0, strategy_items: 5, links: 5 });
  const uids = db.prepare("SELECT uid FROM resource WHERE origin='command_center' ORDER BY uid").all();
  const stamp = db.prepare('SELECT max(updated_at) m FROM resource').get().m;
  const r2 = importCommandCenter(db, FIXTURE, {});
  assert.deepEqual(r2.arsenal, { resources: 0, resources_changed: 0, strategy_items: 0, links: 0 });
  assert.deepEqual(db.prepare("SELECT uid FROM resource WHERE origin='command_center' ORDER BY uid").all(), uids);
  assert.equal(db.prepare('SELECT max(updated_at) m FROM resource').get().m, stamp);
  const aamc = db.prepare("SELECT * FROM resource WHERE name='AAMC CARS QB'").get();
  assert.equal(aamc.provider, 'AAMC Official Prep'); assert.equal(aamc.expires_on, '2027-01-02'); assert.equal(aamc.status, 'In progress'); assert.equal(aamc.phase, 'Jan 1');
  // the access date changing in the file updates the row; it never creates a second one
  const moved = FIXTURE.replace('Jan 2, 2027', 'Jan 9, 2027');
  assert.deepEqual(importCommandCenter(db, moved, {}).arsenal, { resources: 0, resources_changed: 2, strategy_items: 0, links: 0 });
  assert.equal(db.prepare("SELECT count(*) n FROM resource WHERE origin='command_center'").get().n, 6);
  assert.equal(db.prepare("SELECT expires_on FROM resource WHERE name='AAMC FL 1'").get().expires_on, '2027-01-09');
  // a file without these sections still imports (older Command Center files)
  const bare = FIXTURE.replace(/,"resources":[\s\S]*?\}\s*\}; render/, '}; render');
  assert.equal(importCommandCenter(fresh(), bare, {}).arsenal, null);
});

test('progress is derived from plan items and logged attempts, never stored; pace and expiry follow real dates', () => {
  const db = fresh(); importCommandCenter(db, FIXTURE, {});
  let a = getArsenal(db, NOW);
  assert.deepEqual([row(a, 'UWorld Science Qs').plan.done, row(a, 'UWorld Science Qs').plan.total, row(a, 'UWorld Science Qs').plan.qs_planned], [0, 1, 40]);
  assert.equal(row(a, 'Pankow P/S').plan.tracked, false);            // nothing in the plan mentions it: no invented progress
  assert.equal(row(a, 'Jack Westin CARS').plan.total, 1);            // "JW CARS" -> Jack Westin
  assert.equal(row(a, 'AAMC CARS QB').plan.total, 1);                // "AAMC CARS" only, not JW
  assert.equal(db.prepare("SELECT count(*) n FROM resource WHERE completed_items>0 OR total_items>0").get().n, 0);
  const g = a.groups[0];
  assert.equal(g.days_left, 2); assert.equal(g.level, 'critical');
  assert.equal(row(a, 'AAMC CARS QB').pace.per_day, 0.5);
  setItemDone(db, db.prepare("SELECT id FROM plan_item WHERE label LIKE 'UWorld%'").get().id, true);
  S.recordAttempt(db, { source: 'uworld', correct: true, concept_id: 'enzyme-inhibition' });
  S.recordAttempt(db, { source: 'uworld', correct: false });
  a = getArsenal(db, NOW);
  assert.deepEqual([row(a, 'UWorld Science Qs').plan.done, row(a, 'UWorld Science Qs').plan.qs_done, row(a, 'UWorld Science Qs').complete], [1, 40, true]);
  assert.deepEqual(a.groups.find(x => x.provider === 'UWorld MCAT').logged, [{ source: 'uworld', n: 2, correct: 1 }]);
  assert.equal(getArsenal(db, new Date(2027, 0, 5)).groups[0].level, 'expired');
  assert.equal(getArsenal(db, new Date(2026, 9, 1)).groups[0].level, null);
});

test('phase ranges are matched to plan dates', () => {
  const dates = ['2026-10-08', '2026-12-30', '2027-01-25'];
  assert.deepEqual(phaseRange('Daily Oct 8 – Jan 25', dates), ['2026-10-08', '2027-01-25']);
  assert.deepEqual(phaseRange('Oct 8 onward', dates), ['2026-10-08', '2027-01-25']);
  assert.equal(phaseRange('Nov 3', dates), null);
  assert.equal(phaseRange('whenever', dates), null);
});

test('placeholder links are unverified; nothing is ever called verified', () => {
  assert.equal(classifyLink('https://www.reddit.com/r/Mcat/comments/pankow_ps_deck/').state, 'unverified');
  assert.equal(classifyLink('https://www.reddit.com/r/Mcat/comments/captain_hook_deck/').state, 'unverified');
  assert.equal(classifyLink('https://www.reddit.com/r/Mcat/comments/abcdef/x/').state, 'unverified');      // letters only: a word, not an id
  assert.equal(classifyLink('https://www.reddit.com/r/Mcat/comments/1abc2de/x/').state, 'unchecked');
  assert.equal(classifyLink('https://example.com/bp').state, 'unverified');
  assert.equal(classifyLink('https://www.uworld.com/<your-link>').state, 'unverified');
  assert.equal(classifyLink('javascript:alert(1)').state, 'unverified');
  assert.equal(classifyLink('nope').state, 'unverified');
  assert.equal(classifyLink('https://www.uworld.com/').state, 'unchecked');
  const db = fresh(); importCommandCenter(db, FIXTURE, {});
  const a = getArsenal(db, NOW);
  assert.equal(a.links.find(l => l.key === 'pankow').state, 'unverified');
  assert.equal(row(a, 'Pankow P/S').link.state, 'unverified');
  assert.ok(!a.links.some(l => l.state === 'verified' || l.state === 'working'));
});

test('strategy notes: save, import from the old page localStorage (bare object or {strat_notes}), fill-only', () => {
  const db = fresh(); importCommandCenter(db, FIXTURE, {});
  assert.equal(getStrategies(db).advice.length, 2); assert.equal(getStrategies(db).cars_timing[0].k, 'Passage 1–5');
  saveStratNote(db, 'cars', 'my cars note');
  assert.throws(() => saveStratNote(db, 'nope', 'x'), /unknown notes section/);
  const r = importProgress(db, JSON.stringify({ cars: 'old cars', cp: 'old cp', general: 'g', junk: 'x', bb: '' }));
  assert.deepEqual(r.strat_notes.ignored, ['junk']);
  assert.deepEqual(r.strat_notes.imported, ['cp', 'general']); assert.deepEqual(r.strat_notes.kept_existing, ['cars']);
  assert.equal(getStrategies(db).notes.cars.body, 'my cars note'); assert.equal(getStrategies(db).notes.cp.body, 'old cp');
  const r2 = importProgress(db, { checks: {}, strat_notes: JSON.stringify({ ps: 'psych' }) });
  assert.deepEqual(r2.strat_notes.imported, ['ps']); assert.equal(r2.checks_imported, 0);
  assert.throws(() => importProgress(db, '{"hello":1}'), /no "checks"/);
});

test('arsenal syncs between devices without duplicates; notes and rows are newest-wins', () => {
  const vault = tmp('arsync-'), a = fresh(), b = fresh();
  importCommandCenter(a, FIXTURE, {}); saveStratNote(a, 'cp', 'from A');
  importCommandCenter(b, FIXTURE, {});                          // both devices import the same file
  writeSyncFile(a, vault); importSyncFiles(b, vault, { force: true });
  assert.equal(b.prepare('SELECT count(*) n FROM resource').get().n, 6);
  assert.equal(b.prepare('SELECT count(*) n FROM strategy_item').get().n, 5);
  assert.equal(getStrategies(b).notes.cp.body, 'from A');
  a.prepare("UPDATE resource SET status='Done', updated_at='2027-01-01T00:00:00.000Z' WHERE name='Pankow P/S'").run();
  saveStratNote(b, 'cp', 'from B, newer');
  writeSyncFile(a, vault); writeSyncFile(b, vault); importSyncFiles(a, vault, { force: true }); importSyncFiles(b, vault, { force: true });
  assert.equal(b.prepare("SELECT status FROM resource WHERE name='Pankow P/S'").get().status, 'Done');
  assert.equal(getStrategies(a).notes.cp.body, 'from B, newer');
  assert.equal(a.prepare('SELECT count(*) n FROM resource').get().n, 6);
  const c = fresh(); importSyncFiles(c, vault, { force: true });  // a device that never imported gets everything
  assert.equal(getArsenal(c, NOW).groups.length, 4); assert.equal(c.prepare('SELECT count(*) n FROM resource_link').get().n, 5);
});

test('Obsidian notes: created, block replaced on regeneration, user text outside the block kept, indexed for search', () => {
  assert.equal(withBlock('', 'x', '# T'), `# T\n\n${BEGIN}\nx\n${END}\n`);
  assert.equal(withBlock(`mine\n${BEGIN}\nold\n${END}\nafter`, 'new', '#'), `mine\n${BEGIN}\nnew\n${END}\nafter`);
  assert.equal(withBlock('just mine', 'n', '#'), `just mine\n\n${BEGIN}\nn\n${END}\n`);
  const db = fresh(), vault = tmp('arvault-');
  importCommandCenter(db, FIXTURE, { vaultDir: vault }); saveStratNote(db, 'bb', 'know your controls');
  const r = writeArsenalNotes(db, vault, NOW);
  for (const f of ['Resources/My Arsenal.md', 'Resources/Pankow P-S.md', 'Resources/UWorld Science Qs.md', 'Question Strategies/Timing and Advice.md']) assert.ok(fs.existsSync(path.join(vault, f)), f);
  assert.ok(r.written.length >= 8);
  const pank = fs.readFileSync(path.join(vault, 'Resources/Pankow P-S.md'), 'utf8');
  assert.match(pank, /UNVERIFIED/); assert.match(pank, /No plan items match/);
  assert.match(fs.readFileSync(path.join(vault, 'Resources/My Arsenal.md'), 'utf8'), /\[\[Resources\/UWorld Science Qs\|UWorld Science Qs\]\]/);
  assert.match(fs.readFileSync(path.join(vault, 'Question Strategies/Timing and Advice.md'), 'utf8'), /know your controls/);
  // the user writes below the block; progress changes; regenerate
  const uw = path.join(vault, 'Resources/UWorld Science Qs.md');
  fs.appendFileSync(uw, '\nMY OWN TIPS: do timed blocks\n');
  setItemDone(db, db.prepare("SELECT id FROM plan_item WHERE label LIKE 'UWorld%'").get().id, true);
  assert.deepEqual(writeArsenalNotes(db, vault, NOW).written.includes('Resources/UWorld Science Qs.md'), true);
  const after = fs.readFileSync(uw, 'utf8');
  assert.match(after, /MY OWN TIPS/); assert.match(after, /Planned tasks done: 1\/1/); assert.doesNotMatch(after, /Planned tasks done: 0\/1/);
  assert.equal(writeArsenalNotes(db, vault, NOW).written.length, 0);   // nothing changed: no rewrite
  // searchable by the tutor
  indexVault(db, vault);
  assert.ok(searchVault(db, 'UWorld Science Qs progress', 5).some(h => h.path === 'Resources/UWorld Science Qs.md'));
  assert.ok(searchVault(db, 'controls', 5).some(h => h.path === 'Question Strategies/Timing and Advice.md'));
  assert.equal(writeArsenalNotes(fresh(), vault).written.length, 0);    // no arsenal data: writes nothing
});

test('tutor context and missions prefer the student\'s own resources', () => {
  const db = fresh(); importCommandCenter(db, FIXTURE, {});
  assert.match(resourceLine(db, NOW), /UWorld Science Qs \(0\/1 planned tasks done/);
  assert.match(buildContext(db, tmp('v-'), 'explain km', {}).contextText, /Your resources \(recommend practice from these first\): .*UWorld Science Qs/);
  const c = buildCandidates(db, NOW).candidates;
  const diag = c.find(x => x.kind === 'diagnostic'); assert.match(diag.resource, /UWorld Science Qs/);
  const soon = c.find(x => /before it expires/.test(x.title)); assert.ok(soon); assert.equal(soon.priority, 1); assert.match(soon.reason, /2027-01-02 \(2 days\)/);
  for (let i = 0; i < 3; i++) S.recordAttempt(db, { source: 'manual', correct: false, concept_id: 'enzyme-inhibition' });
  assert.match(buildCandidates(db, NOW).candidates.find(x => x.kind === 'retrieval' || x.kind === 'remediate').resource, /UWorld Science Qs/);
  assert.equal(buildCandidates(fresh(), NOW).candidates.find(x => x.kind === 'diagnostic').resource, 'Any qbank you own');
});
