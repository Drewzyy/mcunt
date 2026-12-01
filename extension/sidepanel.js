// MCAT Ascend side panel. Reads the active page (all frames) while open and adapts: question pages pre-fill the log,
// suggest the concept, and give the tutor full context. Nothing read from the page is stored unless you log/save it.
import { readPage } from './reader.js';

const $ = id => document.getElementById(id);
const SITES = [
  [/uworld\.com$/, 'uworld', 'UWorld'], [/aamc\.org$/, 'aamc', 'AAMC'], [/blueprintprep\.com$/, 'blueprint', 'Blueprint'],
  [/jackwestin\.com$/, 'jackwestin', 'Jack Westin'], [/khanacademy\.org$/, 'khan', 'Khan Academy'], [/kaptest\.com$/, 'kaplan', 'Kaplan'],
  [/princetonreview\.com$/, 'princeton', 'Princeton Review'],
];
const KIND_LABEL = { question: 'Question', 'passage-question': 'Passage question', article: 'Article', page: 'Page' };
let cfg = { key: '', port: 4317 }, concepts = [];
let page = { source: 'other', label: '—', snap: null, sig: '', guesses: [] };
const pick = { result: '0', conf: '3', mine: '', keyans: '' };
let userTouched = {}; // never overwrite a field the user edited

const toast = (m, kind = '') => { const t = $('toast'); t.textContent = m; t.className = 'show ' + kind; clearTimeout(toast.t); toast.t = setTimeout(() => (t.className = ''), 2800); };
const base = () => `http://127.0.0.1:${cfg.port}`;
async function api(path, opts = {}) {
  const r = await fetch(base() + '/api' + path, { ...opts, headers: { 'content-type': 'application/json', 'x-ascend-token': cfg.key },
    body: opts.body ? JSON.stringify(opts.body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
  return j;
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const setStatus = (cls, text) => { $('status').className = 'status ' + cls; $('status').querySelector('b').textContent = text; };

// ---------- connection ----------
async function connect() {
  try {
    await api('/ext/info');
    setStatus('ok', 'Connected');
    $('setup').hidden = true; $('ui').hidden = false;
    loadConcepts(); refreshAnki(); refreshToday(); scan(true);
  } catch (e) {
    const wrongKey = /token|401/i.test(e.message);
    setStatus('bad', wrongKey ? 'Wrong key' : 'App closed');
    $('setupwhy').innerHTML = wrongKey
      ? 'That key didn’t work. Copy it again from <b>Settings → Browser extension</b> in the app.'
      : 'Open MCAT Ascend on this computer, then go to <b>Settings → Browser extension</b> and copy the key.';
    $('setup').hidden = false; $('ui').hidden = true;
  }
}
async function loadConcepts() {
  try {
    const topics = await api('/curriculum');
    concepts = topics.flatMap(t => t.concepts.map(c => ({ id: c.id, label: `${c.name} (${t.id})` })));
    $('concepts').replaceChildren(...concepts.map(c => Object.assign(document.createElement('option'), { value: c.label })));
  } catch {}
}
async function refreshAnki() {
  try {
    const a = await api('/anki');
    $('ankiinfo').textContent = a.connected ? `Anki · ${a.total} cards · ${a.due_today} due${a.retention_30d != null ? ` · ${Math.round(a.retention_30d * 100)}% retention` : ''}` : 'Anki not synced yet. Open Anki with the AnkiConnect add-on.';
  } catch {}
}
async function refreshToday() {
  try {
    const p = await api('/plan/today'); if (!p) return;
    $('today').hidden = false;
    $('todaylabel').textContent = `Today · ${p.day.type.replace(/\s+—.*/, '')}`;
    $('todaycount').textContent = `${p.done}/${p.total}`;
    $('todaybar').style.width = `${Math.round(p.frac * 100)}%`;
  } catch {}
}

// ---------- reading the page ----------
function mergeFrames(results) {
  const snaps = results.map(r => r.result).filter(Boolean);
  if (!snaps.length) return null;
  const rank = s => ({ 'passage-question': 3, question: 2, article: 1, page: 0 }[s.kind] * 1e6 + s.length);
  const best = snaps.sort((a, b) => rank(b) - rank(a))[0];
  const top = snaps.find(s => !s.frame) || best;
  return { ...best, url: top.url, title: top.title, host: top.host, selection: snaps.map(s => s.selection).find(Boolean) || '' };
}
async function scan(force = false) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url || !/^https?:/.test(tab.url)) { renderPage(null, 'Open a web page to read it'); return; }
  let snap = null;
  try { snap = mergeFrames(await chrome.scripting.executeScript({ target: { tabId: tab.id, allFrames: true }, func: readPage })); }
  catch { renderPage(null, 'This page can’t be read by extensions'); return; }
  if (!snap) return;
  const sig = [snap.url, snap.kind, snap.length, snap.chosen, snap.correct, snap.qid, snap.selection.length].join('|');
  if (!force && sig === page.sig) return;
  const newQuestion = page.snap?.stem !== snap.stem || page.snap?.url !== snap.url;
  const m = SITES.find(([re]) => re.test(snap.host));
  page = { ...page, snap, sig, source: m ? m[1] : 'other', label: m ? m[2] : snap.host };
  if (newQuestion) { userTouched = {}; page.guesses = []; guessConcept(); }
  renderPage(snap);
  autofill(snap);
}
async function guessConcept() {
  const s = page.snap; if (!s) return;
  const text = s.stem ? [s.passage, s.stem, ...Object.values(s.choices)].filter(Boolean).join('\n') : s.text;
  try { page.guesses = await api('/concept/guess', { method: 'POST', body: { text: text.slice(0, 8000) } }); } catch { page.guesses = []; }
  renderPage(page.snap); autofill(page.snap);
}

function renderPage(s, msg) {
  $('site').textContent = s ? page.label : '—';
  const kind = $('kind'), box = $('detected');
  if (!s) { kind.className = 'kind'; kind.textContent = msg || ''; box.replaceChildren(); $('actions').hidden = true; return; }
  kind.className = 'kind live'; kind.textContent = `${KIND_LABEL[s.kind]}${s.position ? ` · ${s.position}` : ''}`;
  const facts = el('div', 'facts');
  const n = Object.keys(s.choices).length;
  if (n) facts.append(el('span', 'fact', `${n} choices`));
  if (s.qid) facts.append(el('span', 'fact', `ID ${s.qid}`));
  if (s.chosen) facts.append(el('span', 'fact' + (s.correct ? (s.chosen === s.correct ? ' good' : ' bad') : ''), `You: ${s.chosen}`));
  if (s.correct) facts.append(el('span', 'fact good', `Correct: ${s.correct}`));
  if (s.hasExplanation) facts.append(el('span', 'fact', 'Explanation shown'));
  for (const g of page.guesses.slice(0, 2)) {
    const c = el('span', 'fact concept', `◆ ${g.name}`); c.title = 'Use this concept in the log';
    c.onclick = () => { const x = concepts.find(k => k.id === g.id); if (x) { $('concept').value = x.label; userTouched.concept = true; toast('Concept set'); } };
    facts.append(c);
  }
  const parts = [];
  if (s.stem) parts.push(el('p', 'stem', s.stem));
  else if (s.kind === 'article') parts.push(el('p', 'stem', s.title));
  box.replaceChildren(...parts, facts);
  $('actions').hidden = false;
  $('whywrong').hidden = !(s.chosen && s.correct && s.chosen !== s.correct);
  const sel = $('selection');
  sel.hidden = !s.selection; sel.textContent = s.selection ? `Highlighted: ${s.selection}` : '';
}

function setLetter(id, v) { pick[id] = v || ''; for (const x of $(id).children) x.classList.toggle('on', x.dataset.v === pick[id]); }
function autofill(s) {
  if (!s) return;
  if (s.chosen && !userTouched.mine) setLetter('mine', s.chosen);
  if (s.correct && !userTouched.keyans) setLetter('keyans', s.correct);
  if (s.chosen && s.correct && !userTouched.result) setSeg('result', s.chosen === s.correct ? '1' : '0');
  if (s.qid && !userTouched.qid) $('qid').value = s.qid;
  if (page.guesses[0] && !userTouched.concept) { const x = concepts.find(k => k.id === page.guesses[0].id); if (x) $('concept').value = x.label; }
  if (!userTouched.front && !$('front').value) $('front').value = (s.selection || '').slice(0, 400);
}

// ---------- page context for the tutor ----------
function pageContext() {
  const s = page.snap; if (!s) return null;
  if (s.stem) {
    const lines = [s.passage && `Passage:\n${s.passage}`, `Question: ${s.stem}`, ...Object.entries(s.choices).map(([k, v]) => `${k}. ${v}`),
      s.chosen && `Student chose: ${s.chosen}`, s.correct && `Marked correct on page: ${s.correct}`];
    return lines.filter(Boolean).join('\n').slice(0, 12000);
  }
  return `${s.title}\n\n${s.selection ? `Highlighted: ${s.selection}\n\n` : ''}${s.text}`.slice(0, 12000);
}
const QUICK = {
  teach: () => page.snap?.stem ? 'What is this question testing? Teach me the concept from ELI5 up to MCAT level, then tell me how to recognize this question type.' : 'Teach me the key MCAT concepts on this page, from ELI5 up to MCAT level.',
  wrong: () => `I picked ${page.snap.chosen} but the answer is ${page.snap.correct}. Diagnose the specific misconception behind my choice, then teach the fix.`,
  distractors: () => 'Go through every answer choice: why the correct one is right, and exactly why each wrong one is tempting and wrong.',
  cards: () => 'Suggest 3 atomic Anki cards (front / back) that would prevent me from missing this again. Keep answers short.',
};

// ---------- actions ----------
async function addCard() {
  const b = $('addcard'); b.disabled = true; b.textContent = 'Adding…';
  try {
    const tags = $('tags').value.split(/[\s,]+/).filter(Boolean).map(t => t.replace(/[^\w:-]/g, ''));
    const r = await api('/anki/card', { method: 'POST', body: { front: $('front').value.trim(), back: $('back').value.trim(), tags: [...tags, page.source] } });
    if (r.added) { toast('Added to Anki', 'good'); $('front').value = ''; $('back').value = ''; setTimeout(refreshAnki, 2500); }
    else toast(`Not added: ${r.reason}`, 'bad');
  } catch (e) { toast(e.message, 'bad'); } finally { b.disabled = false; b.textContent = 'Add to Anki'; }
}
function setSeg(id, v) { pick[id] = v; for (const x of $(id).children) x.classList.toggle('on', x.dataset.v === v); }
function segmented(id, toggleable) {
  $(id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    userTouched[id] = true;
    setSeg(id, toggleable && pick[id] === b.dataset.v ? '' : b.dataset.v);
  });
}
function letters(id) {
  $(id).replaceChildren(...'ABCDE'.split('').map(l => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.dataset.v = l; return b; }));
  segmented(id, true);
}
async function logQuestion() {
  const c = concepts.find(x => x.label === $('concept').value);
  if ($('concept').value && !c) return toast('Pick a concept from the list', 'bad');
  try {
    const r = await api('/attempts', { method: 'POST', body: { source: page.source, external_id: $('qid').value.trim() || undefined, concept_id: c?.id,
      correct: pick.result === '1', confidence: +pick.conf, seconds: +$('secs').value || undefined,
      my_answer: pick.mine || undefined, correct_answer: pick.keyans || undefined, reasoning: $('reason').value || undefined } });
    toast(r.missed_id ? 'Logged · sent to Missed Questions' : 'Logged', 'good');
    for (const id of ['qid', 'secs', 'reason']) $(id).value = '';
    setLetter('mine', ''); setLetter('keyans', '');
    userTouched = { mine: true, keyans: true, qid: true, result: true }; // don't re-fill the same question
  } catch (e) { toast(e.message, 'bad'); }
}
async function askTutor(question) {
  const q = (question ?? $('ask').value).trim(); if (!q) return;
  const out = $('answer'); out.className = 'answer'; out.textContent = 'Thinking…';
  const ctx = { screen: `browser: ${page.label}`, detail: page.snap?.title?.slice(0, 120) };
  if ($('sendpage').checked) { const pc = pageContext(); if (pc) ctx.question = pc; }
  if (page.guesses[0]) ctx.concept_name = page.guesses[0].name;
  $('asktutor').disabled = true;
  try {
    const r = await fetch(base() + '/api/tutor', { method: 'POST', headers: { 'content-type': 'application/json', 'x-ascend-token': cfg.key }, body: JSON.stringify({ question: q, context: ctx }) });
    if (!r.ok) throw new Error((await r.json()).error);
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '';
    for (;;) {
      const { value, done } = await rd.read(); if (done) break;
      buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const type = /^event: (\w+)/m.exec(ev)?.[1], data = JSON.parse(/^data: (.*)$/m.exec(ev)?.[1] || 'null');
        if (type === 'text') { text += data; out.textContent = text; out.scrollTop = out.scrollHeight; }
        if (type === 'error') throw new Error(data.error);
        if (type === 'done' && data.citations?.length) out.append(Object.assign(document.createElement('div'), { className: 'meta', textContent: 'From your vault: ' + data.citations.map(c => c.title).join(', ') }));
      }
    }
    if (question == null) $('ask').value = '';
  } catch (e) { out.textContent = e.message; } finally { $('asktutor').disabled = false; }
}
function showTab(name) {
  for (const t of document.querySelectorAll('.tabs button')) t.setAttribute('aria-selected', String(t.dataset.tab === name));
  for (const p of document.querySelectorAll('.pane')) p.hidden = p.dataset.pane !== name;
}

// ---------- wiring ----------
document.querySelector('.tabs').addEventListener('click', e => { const b = e.target.closest('button[data-tab]'); if (b) showTab(b.dataset.tab); });
segmented('result'); segmented('conf'); letters('mine'); letters('keyans');
for (const id of ['qid', 'concept', 'front']) $(id).addEventListener('input', () => (userTouched[id] = true));
$('actions').addEventListener('click', e => { const b = e.target.closest('button[data-ask]'); if (!b) return; showTab('tutor'); $('sendpage').checked = true; askTutor(QUICK[b.dataset.ask]()); });
$('reread').onclick = () => scan(true);
$('save').onclick = async () => { cfg = { key: $('key').value.trim(), port: +$('port').value || 4317 }; await chrome.storage.local.set({ cfg }); connect(); };
$('key').addEventListener('keydown', e => { if (e.key === 'Enter') $('save').click(); });
$('disconnect').onclick = async () => { await chrome.storage.local.remove('cfg'); cfg = { key: '', port: 4317 }; $('key').value = ''; connect(); };
$('addcard').onclick = addCard;
$('logq').onclick = logQuestion;
$('asktutor').onclick = () => askTutor();
$('ask').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askTutor(); } });
$('openapp').onclick = () => chrome.tabs.create({ url: base() });
chrome.tabs.onActivated.addListener(() => scan(true));
chrome.tabs.onUpdated.addListener((_, info) => { if (info.status === 'complete') scan(true); });
// keep up with single-page apps (qbanks change questions without reloading): cheap re-read while visible
setInterval(() => { if (!$('ui').hidden && document.visibilityState === 'visible') scan(false); }, 2500);
setInterval(() => { if (!$('ui').hidden) { refreshToday(); refreshAnki(); } }, 60000);

chrome.storage.local.get('cfg').then(({ cfg: c }) => { if (c) { cfg = c; $('key').value = c.key; $('port').value = c.port; } connect(); });
