// MCAT Ascend side panel. All data goes to the local app (127.0.0.1); the app talks to Anki and the AI.
const $ = id => document.getElementById(id);
const SITES = [
  [/uworld\.com$/, 'uworld', 'UWorld'], [/aamc\.org$/, 'aamc', 'AAMC'], [/blueprintprep\.com$/, 'blueprint', 'Blueprint'],
  [/jackwestin\.com$/, 'jackwestin', 'Jack Westin'], [/khanacademy\.org$/, 'khan', 'Khan Academy'], [/kaptest\.com$/, 'kaplan', 'Kaplan'],
  [/princetonreview\.com$/, 'princeton', 'Princeton Review'],
];
let cfg = { key: '', port: 4317 }, page = { host: '', title: '', selection: '', source: 'other', label: 'Other site' }, concepts = [];

const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2800); };
const base = () => `http://127.0.0.1:${cfg.port}`;
async function api(path, opts = {}) {
  const r = await fetch(base() + '/api' + path, { ...opts, headers: { 'content-type': 'application/json', 'x-ascend-token': cfg.key },
    body: opts.body ? JSON.stringify(opts.body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
  return j;
}

async function connect() {
  const s = $('status');
  try {
    await api('/ext/info');
    s.textContent = 'connected'; s.className = 'pill ok';
    $('setup').hidden = true; $('ui').hidden = false;
    loadConcepts(); refreshAnki(); readPage();
  } catch (e) {
    s.textContent = /401/.test(e.message) || /token/.test(e.message) ? 'wrong key' : 'app not running'; s.className = 'pill bad';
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
    $('ankiinfo').textContent = a.connected ? `Anki: ${a.total} cards, ${a.due_today} due${a.retention_30d != null ? `, ${Math.round(a.retention_30d * 100)}% retention` : ''}` : 'Anki not synced yet. Open Anki with AnkiConnect installed.';
  } catch {}
}

async function readPage() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url || !/^https?:/.test(tab.url)) { $('site').textContent = 'no page'; return; }
  const host = new URL(tab.url).hostname.replace(/^www\./, '');
  const m = SITES.find(([re]) => re.test(host));
  page = { ...page, host, title: tab.title || '', source: m ? m[1] : 'other', label: m ? m[2] : host };
  $('site').textContent = page.label;
}

async function grabSelection() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    const [res] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: () => String(window.getSelection() || '') });
    page.selection = (res?.result || '').trim().slice(0, 4000);
  } catch { page.selection = ''; }
  if (!page.selection) { $('selinfo').textContent = 'Nothing selected (or this page blocks extensions).'; return; }
  $('selinfo').textContent = `Selected ${page.selection.length} characters.`;
  if (!$('front').value) $('front').value = page.selection.slice(0, 400);
  $('sendsel').checked = true;
}

async function addCard() {
  const b = $('addcard'); b.disabled = true;
  try {
    const tags = $('tags').value.split(/[\s,]+/).filter(Boolean).map(t => t.replace(/[^\w:-]/g, ''));
    const r = await api('/anki/card', { method: 'POST', body: { front: $('front').value.trim(), back: $('back').value.trim(), tags: [...tags, page.source] } });
    if (r.added) { toast('Added to Anki'); $('front').value = ''; $('back').value = ''; setTimeout(refreshAnki, 2500); }
    else toast(`Not added: ${r.reason}`);
  } catch (e) { toast(e.message); } finally { b.disabled = false; }
}

async function logQuestion() {
  const c = concepts.find(x => x.label === $('concept').value);
  if ($('concept').value && !c) return toast('Pick a concept from the list');
  try {
    const r = await api('/attempts', { method: 'POST', body: { source: page.source, external_id: $('qid').value.trim() || undefined, concept_id: c?.id,
      correct: $('correct').value === '1', confidence: +$('conf').value, seconds: +$('secs').value || undefined,
      my_answer: $('mine').value || undefined, correct_answer: $('keyans').value || undefined, reasoning: $('reason').value || undefined } });
    toast(r.missed_id ? 'Logged. Sent to Missed Questions.' : 'Logged.');
    for (const id of ['qid', 'mine', 'keyans', 'secs', 'reason']) $(id).value = '';
  } catch (e) { toast(e.message); }
}

async function askTutor() {
  const q = $('ask').value.trim(); if (!q) return;
  const out = $('answer'); out.textContent = '…';
  const ctx = { screen: `browser: ${page.label}`, detail: page.title.slice(0, 120) };
  if ($('sendsel').checked && page.selection) ctx.question = page.selection;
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
        if (type === 'text') { text += data; out.textContent = text; }
        if (type === 'error') throw new Error(data.error);
      }
    }
  } catch (e) { out.textContent = e.message; }
}

$('save').onclick = async () => {
  cfg = { key: $('key').value.trim(), port: +$('port').value || 4317 };
  await chrome.storage.local.set({ cfg }); connect();
};
$('disconnect').onclick = async () => { await chrome.storage.local.remove('cfg'); cfg = { key: '', port: 4317 }; $('key').value = ''; connect(); };
$('grab').onclick = grabSelection;
$('addcard').onclick = addCard;
$('logq').onclick = logQuestion;
$('asktutor').onclick = askTutor;
$('openapp').onclick = () => chrome.tabs.create({ url: base() });
chrome.tabs.onActivated.addListener(readPage);
chrome.tabs.onUpdated.addListener((_, info) => { if (info.status === 'complete') readPage(); });

chrome.storage.local.get('cfg').then(({ cfg: c }) => { if (c) { cfg = c; $('key').value = c.key; $('port').value = c.port; } connect(); });
