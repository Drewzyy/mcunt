// MCAT Ascend side panel. All data goes to the local app (127.0.0.1); the app talks to Anki and the AI.
const $ = id => document.getElementById(id);
const SITES = [
  [/uworld\.com$/, 'uworld', 'UWorld'], [/aamc\.org$/, 'aamc', 'AAMC'], [/blueprintprep\.com$/, 'blueprint', 'Blueprint'],
  [/jackwestin\.com$/, 'jackwestin', 'Jack Westin'], [/khanacademy\.org$/, 'khan', 'Khan Academy'], [/kaptest\.com$/, 'kaplan', 'Kaplan'],
  [/princetonreview\.com$/, 'princeton', 'Princeton Review'],
];
let cfg = { key: '', port: 4317 }, page = { host: '', title: '', selection: '', source: 'other', label: 'Other site' }, concepts = [];
const pick = { result: '0', conf: '3', mine: '', keyans: '' };

const toast = (m, kind = '') => { const t = $('toast'); t.textContent = m; t.className = 'show ' + kind; clearTimeout(toast.t); toast.t = setTimeout(() => (t.className = ''), 2800); };
const base = () => `http://127.0.0.1:${cfg.port}`;
async function api(path, opts = {}) {
  const r = await fetch(base() + '/api' + path, { ...opts, headers: { 'content-type': 'application/json', 'x-ascend-token': cfg.key },
    body: opts.body ? JSON.stringify(opts.body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
  return j;
}
const setStatus = (cls, text) => { $('status').className = 'status ' + cls; $('status').querySelector('b').textContent = text; };

async function connect() {
  try {
    await api('/ext/info');
    setStatus('ok', 'Connected');
    $('setup').hidden = true; $('ui').hidden = false;
    loadConcepts(); refreshAnki(); refreshToday(); readPage();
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
    const p = await api('/plan/today');
    if (!p) return;
    $('today').hidden = false;
    $('todaylabel').textContent = `Today · ${p.day.type.replace(/\s+—.*/, '')}`;
    $('todaycount').textContent = `${p.done}/${p.total}`;
    $('todaybar').style.width = `${Math.round(p.frac * 100)}%`;
  } catch {}
}

async function readPage() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url || !/^https?:/.test(tab.url)) { $('site').textContent = 'No page'; return; }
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
  const sel = $('selection');
  if (!page.selection) { sel.className = 'sel empty'; sel.textContent = 'Nothing highlighted, or this page blocks extensions.'; return; }
  sel.className = 'sel'; sel.textContent = page.selection;
  if (!$('front').value) $('front').value = page.selection.slice(0, 400);
  $('sendsel').checked = true;
}

async function addCard() {
  const b = $('addcard'); b.disabled = true; b.textContent = 'Adding…';
  try {
    const tags = $('tags').value.split(/[\s,]+/).filter(Boolean).map(t => t.replace(/[^\w:-]/g, ''));
    const r = await api('/anki/card', { method: 'POST', body: { front: $('front').value.trim(), back: $('back').value.trim(), tags: [...tags, page.source] } });
    if (r.added) { toast('Added to Anki', 'good'); $('front').value = ''; $('back').value = ''; setTimeout(refreshAnki, 2500); }
    else toast(`Not added: ${r.reason}`, 'bad');
  } catch (e) { toast(e.message, 'bad'); } finally { b.disabled = false; b.textContent = 'Add to Anki'; }
}

function segmented(id, key) {
  $(id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    pick[key] = pick[key] === b.dataset.v && id !== 'result' && id !== 'conf' ? '' : b.dataset.v;
    for (const x of $(id).children) x.classList.toggle('on', x.dataset.v === pick[key]);
  });
}
function letters(id) {
  $(id).replaceChildren(...'ABCD'.split('').map(l => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.dataset.v = l; return b; }));
  segmented(id, id);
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
    for (const k of ['mine', 'keyans']) { pick[k] = ''; for (const x of $(k).children) x.classList.remove('on'); }
  } catch (e) { toast(e.message, 'bad'); }
}

async function askTutor() {
  const q = $('ask').value.trim(); if (!q) return;
  const out = $('answer'); out.className = 'answer'; out.textContent = 'Thinking…';
  const ctx = { screen: `browser: ${page.label}`, detail: page.title.slice(0, 120) };
  if ($('sendsel').checked && page.selection) ctx.question = page.selection;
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
    $('ask').value = '';
  } catch (e) { out.textContent = e.message; } finally { $('asktutor').disabled = false; }
}

// tabs
document.querySelector('.tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]'); if (!b) return;
  for (const t of document.querySelectorAll('.tabs button')) t.setAttribute('aria-selected', String(t === b));
  for (const p of document.querySelectorAll('.pane')) p.hidden = p.dataset.pane !== b.dataset.tab;
});
segmented('result', 'result'); segmented('conf', 'conf'); letters('mine'); letters('keyans');

$('save').onclick = async () => {
  cfg = { key: $('key').value.trim(), port: +$('port').value || 4317 };
  await chrome.storage.local.set({ cfg }); connect();
};
$('key').addEventListener('keydown', e => { if (e.key === 'Enter') $('save').click(); });
$('disconnect').onclick = async () => { await chrome.storage.local.remove('cfg'); cfg = { key: '', port: 4317 }; $('key').value = ''; connect(); };
$('grab').onclick = grabSelection;
$('addcard').onclick = addCard;
$('logq').onclick = logQuestion;
$('asktutor').onclick = askTutor;
$('ask').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askTutor(); } });
$('openapp').onclick = () => chrome.tabs.create({ url: base() });
chrome.tabs.onActivated.addListener(readPage);
chrome.tabs.onUpdated.addListener((_, info) => { if (info.status === 'complete') readPage(); });
setInterval(() => { if (!$('ui').hidden) { refreshToday(); refreshAnki(); } }, 60000);

chrome.storage.local.get('cfg').then(({ cfg: c }) => { if (c) { cfg = c; $('key').value = c.key; $('port').value = c.port; } connect(); });
