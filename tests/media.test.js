import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../server/db.js';
import { seedCurriculum } from '../server/engine/curriculum.js';
import * as S from '../server/engine/services.js';
import * as M from '../server/engine/media.js';
import { SEED_READING } from '../server/engine/mediaSeed.js';
import { generateMission } from '../server/engine/missions.js';

const fresh = () => { const db = openDb(':memory:'); seedCurriculum(db); M.seedMedia(db); return db; };
const att = (db, concept, correct) => S.recordAttempt(db, { source: 'manual', concept_id: concept, correct, confidence: 3 });

test('seed: every row names a real concept, an https link, and carries a verification date; no YouTube or invented timestamps', () => {
  const db = fresh();
  const rows = M.listMedia(db);
  assert.equal(rows.length, SEED_READING.length);
  assert.ok(rows.length >= 20);
  for (const r of rows) {
    assert.equal(r.origin === 'seed' && r.added_by_you, false);
    assert.match(r.url, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    assert.ok(r.verified_at && r.concept_name, r.title);
    assert.equal(r.start_seconds, null);
    assert.match(r.trust_label, /fetched and confirmed on 2026-12-03/);
  }
  assert.equal(M.seedMedia(db), 0); // idempotent
});

test('a seed row the user deleted is not brought back at the next start', () => {
  const db = fresh();
  const first = M.listMedia(db)[0];
  M.deleteMedia(db, first.id);
  assert.equal(M.seedMedia(db), 0);
  assert.ok(!M.listMedia(db).some(r => r.id === first.id));
});

test('adding your own entry: marked added by you, never called reachable until checked; bad input is rejected', () => {
  const db = fresh();
  const r = M.addMedia(db, { kind: 'video', url: 'https://www.youtube.com/watch?v=abc123', title: 'Enzyme kinetics lecture', concept_id: 'michaelis-menten-kinetics', start: '1:23' });
  assert.equal(r.added_by_you, true);
  assert.equal(r.start_seconds, 83); assert.equal(r.start_label, '1:23');
  assert.equal(r.open_url, 'https://www.youtube.com/watch?v=abc123&t=83s');
  assert.equal(r.verified_at, null);
  assert.match(r.trust_label, /Added by you \(link not checked\)/);
  assert.doesNotMatch(r.trust_label, /reachable|confirmed/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'https://www.youtube.com/watch?v=abc123', title: 'again', concept_id: 'michaelis-menten-kinetics' }), /already added/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'javascript:alert(1)', title: 'x' }), /http/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'http://127.0.0.1:4317/', title: 'x' }), /own machine/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'https://u:p@example.com/', title: 'x' }), /user name/);
  assert.throws(() => M.addMedia(db, { kind: 'movie', url: 'https://example.com/', title: 'x' }), /kind/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'https://example.com/', title: '' }), /title/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'https://example.com/', title: 'x', concept_id: 'nope' }), /concept/);
  assert.throws(() => M.addMedia(db, { kind: 'video', url: 'https://example.com/', title: 'x', start: '1:75' }), /under 60/);
});

test('start times: typed forms parse exactly, nothing is guessed', () => {
  assert.equal(M.parseStart(''), null); assert.equal(M.parseStart(null), null);
  assert.equal(M.parseStart('83'), 83); assert.equal(M.parseStart('1:23'), 83); assert.equal(M.parseStart('1:02:03'), 3723);
  assert.equal(M.parseStart('1m23s'), 83); assert.equal(M.parseStart('2h'), 7200);
  assert.throws(() => M.parseStart('soon'), /start time/);
  assert.equal(M.fmtStart(3723), '1:02:03'); assert.equal(M.fmtStart(83), '1:23');
  const db = fresh();
  const r = M.addMedia(db, { kind: 'audio', url: 'https://example.com/pod', title: 'Pod', start: '5:00' });
  assert.equal(r.open_url, 'https://example.com/pod'); // t= is only appended for YouTube
});

test('Check link: reachable only for a 2xx page that is not a bot challenge; failures are recorded, not hidden', async () => {
  const db = fresh();
  const mk = (title, concept) => M.addMedia(db, { kind: 'video', url: 'https://example.com/' + title.replace(/\W/g, ''), title, concept_id: concept });
  const page = (status, title) => async () => ({ ok: status < 400, status, text: async () => `<html><title>${title}</title></html>` });
  const a = mk('ok page', 'memory'), b = mk('challenge', 'language'), c = mk('gone', 'emotion'), d = mk('down', 'attention');
  assert.equal((await M.checkMedia(db, a.id, { fetchImpl: page(200, 'Fine') })).check_status, 'reachable');
  const rb = await M.checkMedia(db, b.id, { fetchImpl: page(200, 'Client Challenge') });
  assert.equal(rb.check_status, 'unconfirmed'); assert.match(rb.trust_label, /bot check/);
  assert.equal((await M.checkMedia(db, c.id, { fetchImpl: page(404, 'Not found') })).check_status, 'unconfirmed');
  const rd = await M.checkMedia(db, d.id, { fetchImpl: async () => { throw new Error('ENOTFOUND'); } });
  assert.equal(rd.check_status, 'error'); assert.doesNotMatch(rd.trust_label, /reachable when/);
});

test('Check link sends a user agent (sites such as Wikipedia answer 403 without one) and follows redirects through the fetch it is given', async () => {
  const db = fresh();
  const r = M.addMedia(db, { kind: 'reading', url: 'https://example.com/page', title: 'ua test' });
  let seen;
  await M.checkMedia(db, r.id, { fetchImpl: async (url, opts) => { seen = opts; return { ok: true, status: 200, text: async () => '<title>x</title>' }; } });
  assert.equal(seen.headers['user-agent'], M.LINK_CHECK_UA); assert.equal(seen.redirect, 'follow'); assert.ok(seen.signal);
});

test('audio retrieval question: written by the tutor from the concept when Claude works, otherwise none', async () => {
  const db = fresh();
  const a = M.addMedia(db, { kind: 'audio', url: 'https://example.com/pod1', title: 'Neuro podcast', concept_id: 'synaptic-transmission' });
  let seen;
  const r = await M.makeQuestion(db, a.id, { runClaude: async o => { seen = o; return { text: '{"question":"What triggers vesicle fusion at the presynaptic terminal?"}' }; } });
  assert.match(r.question, /vesicle/); assert.match(r.note, /not from the audio/);
  assert.match(seen.prompt, /Synaptic transmission/);
  assert.equal(M.listMedia(db).find(x => x.id === a.id).question, r.question);
  const off = await M.makeQuestion(db, a.id, { runClaude: async () => { throw Object.assign(new Error('x'), { code: 'not_signed_in' }); } });
  assert.equal(off.question, null); assert.match(off.reason, /not installed or not signed in/);
  assert.equal((await M.makeQuestion(db, a.id, {})).question, null);
  const v = M.addMedia(db, { kind: 'video', url: 'https://example.com/v', title: 'v', concept_id: 'memory' });
  await assert.rejects(M.makeQuestion(db, v.id, { runClaude: async () => ({ text: '{}' }) }), /audio/);
  const noConcept = M.addMedia(db, { kind: 'audio', url: 'https://example.com/pod2', title: 'no concept' });
  await assert.rejects(M.makeQuestion(db, noConcept.id, { runClaude: async () => ({ text: '{}' }) }), /concept/);
});

test('recommendations come only from weak concepts with a stored reason; user-added beats curated; none without data', () => {
  const db = fresh();
  assert.deepEqual(M.recommendMedia(db), []);
  // strong concept (no recommendation), weak concept with curated entry
  for (let i = 0; i < 4; i++) att(db, 'memory', 1);
  for (let i = 0; i < 4; i++) att(db, 'michaelis-menten-kinetics', i === 0 ? 1 : 0);
  let rec = M.recommendMedia(db);
  assert.equal(rec.length, 1); assert.equal(rec[0].concept_id, 'michaelis-menten-kinetics');
  assert.match(rec[0].reason, /1\/4 correct on Michaelis-Menten kinetics \(25%\)/); assert.match(rec[0].reason, /curated/);
  const mine = M.addMedia(db, { kind: 'video', url: 'https://example.com/mm', title: 'My MM video', concept_id: 'michaelis-menten-kinetics' });
  rec = M.recommendMedia(db);
  assert.equal(rec[0].id, mine.id); assert.match(rec[0].reason, /You added this one/);
  // a weak concept with nothing in the library gets no invented entry
  for (let i = 0; i < 4; i++) att(db, 'cytoskeleton', 0);
  assert.ok(!M.recommendMedia(db, { limit: 10 }).some(r => r.concept_id === 'cytoskeleton'));
});

test('the mission offers the recommended item as a low-priority task with the reason', () => {
  const db = fresh();
  S.updateProfile(db, { daily_hours: 6, rest_days: [] });
  for (let i = 0; i < 4; i++) att(db, 'glycolysis', 0);
  const m = generateMission(db, new Date('2026-12-02T12:00:00'), { force: true });
  const t = m.tasks.find(x => x.kind === 'media');
  assert.ok(t); assert.match(t.title, /Read: Glycolysis \(Wikipedia\)/); assert.match(t.reason, /0\/4 correct on Glycolysis/); assert.equal(t.priority, 3);
  assert.equal(M.mediaCandidate(freshEmpty(), new Date()), null);
});
function freshEmpty() { return fresh(); }
