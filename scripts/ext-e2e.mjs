// Loads the real unpacked extension into Chromium and drives its side panel against a live app instance.
// Anki is a protocol double (same request/response shape as AnkiConnect v6).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { AnkiClient } from '../server/engine/anki.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const notes = [];
const ankiFetch = async (url, opts) => {
  const { action, params } = JSON.parse(opts.body);
  if (action === 'addNote') notes.push(params.note);
  const res = { version: 6, createDeck: 1, canAddNotes: [true], addNote: 1000 + notes.length, findCards: [], cardsInfo: [], getReviewsOfCards: {} }[action];
  return { ok: true, json: async () => ({ result: res, error: null }) };
};
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ext-e2e-'));
const vaultDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ext-e2e-vault-'));
fs.cpSync(path.resolve('vault'), vaultDir, { recursive: true });
const aiRequests = [];
// Claude Code runner stub: records what would be sent to the CLI (the prompt goes on stdin in the real runner).
const claude = {
  run: async ({ system, prompt, model, onText }) => {
    aiRequests.push({ system, prompt, model });
    if (/atomic Anki card/.test(system)) return { text: JSON.stringify({ front: 'What stays constant when light enters glass?', back: 'Frequency' }), model };
    onText?.('Stub tutor answer.');
    return { text: 'Stub tutor answer.', model, usage: { input_tokens: 1, output_tokens: 3 }, firstTokenMs: 1 };
  },
  status: async () => ({ installed: true, version: 'stub', signed_in: true, error: null }),
};
const app = createApp({ dataDir, vaultDir, anki: new AnkiClient('http://x', ankiFetch), claude });
await new Promise(r => app.server.listen(4317, '127.0.0.1', r));

// A qbank-like site: the question lives in an iframe (as many qbanks render it) and changes without a reload.
const Q1 = `<div class="hdr">Question Id: 48213</div><p>Item 7 of 40</p>
<p>A researcher adds compound X to an enzyme assay. At saturating substrate the maximum rate is unchanged, but the substrate concentration needed for half-maximal rate rises. Which best describes compound X?</p>
<ul><li class="answer-choice"><input type="radio" name="a"> A. An uncompetitive inhibitor</li>
<li class="answer-choice selected"><input type="radio" name="a" checked> B. A noncompetitive inhibitor</li>
<li class="answer-choice correct-answer"><input type="radio" name="a"> C. A competitive inhibitor</li>
<li class="answer-choice"><input type="radio" name="a"> D. An irreversible inhibitor</li></ul>
<button class="flag-btn is-flagged" aria-label="Flag question">⚑</button>
<h3>Explanation</h3><p>Correct answer: C. Raising apparent Km with unchanged Vmax indicates competitive inhibition.</p><p>Time Spent: 1 min 32 sec</p>`;
const site = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  if (req.url === '/frame') return res.end(`<!doctype html><title>q</title><body><main id="q">${Q1}</main></body>`);
  res.end('<!doctype html><title>Practice Block</title><p id="t">Competitive inhibitors raise apparent Km; Vmax is unchanged.</p><iframe id="f" src="/frame" width="800" height="600"></iframe>');
});
await new Promise(r => site.listen(0, '127.0.0.1', r));

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ext-profile-'));
const ext = path.resolve('extension');
const ctx = await chromium.launchPersistentContext(userDir, { channel: 'chromium', headless: true, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
let passed = 0;
const step = async (n, fn) => { await fn(); passed++; console.log('ok -', n); };
try {
  let [sw] = ctx.serviceWorkers(); if (!sw) sw = await ctx.waitForEvent('serviceworker');
  const id = new URL(sw.url()).host;
  const sitePage = await ctx.newPage();
  await sitePage.goto(`http://127.0.0.1:${site.address().port}/`);
  await sitePage.waitForSelector('iframe');
  await sitePage.frameLocator('#f').locator('li').first().waitFor();
  await sitePage.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.getElementById('t')); getSelection().removeAllRanges(); getSelection().addRange(r); });
  const panel = await ctx.newPage();
  await panel.goto(`chrome-extension://${id}/sidepanel.html`);

  await step('wrong key is rejected', async () => {
    await panel.fill('#key', 'nope'); await panel.click('#save');
    await panel.waitForSelector('#status.bad'); await panel.waitForSelector('#setupwhy:has-text("didn")');
  });
  await step('correct key connects', async () => {
    await panel.fill('#key', app.token); await panel.click('#save');
    await panel.waitForSelector('#status.ok');
  });
  await step('reads the question inside the iframe and adapts (choices, your answer, correct answer, ID, concept)', async () => {
    await panel.evaluate(async () => { const [t] = await chrome.tabs.query({ url: 'http://127.0.0.1/*' }); await chrome.tabs.update(t.id, { active: true }); });
    await panel.click('#reread');
    await panel.waitForFunction(() => document.getElementById('kind').textContent.startsWith('Question'));
    await panel.waitForSelector('.fact.concept:has-text("Enzyme inhibition")');
    const facts = await panel.locator('#detected').innerText();
    for (const f of ['4 choices', 'ID 48213', 'You: B', 'Correct: C', 'Explanation shown']) assert.ok(facts.includes(f), `missing "${f}" in: ${facts}`);
    assert.match(facts, /maximum rate is unchanged/);
    assert.equal(await panel.locator('#whywrong').isVisible(), true);
  });
  await step('Log tab is pre-filled from the page and logs correctly', async () => {
    await panel.click('.tabs button[data-tab=log]');
    assert.equal(await panel.locator('#mine button.on').innerText(), 'B');
    assert.equal(await panel.locator('#keyans button.on').innerText(), 'C');
    assert.equal(await panel.locator('#result button.on').getAttribute('data-v'), '0');
    assert.equal(await panel.inputValue('#qid'), '48213');
    assert.equal(await panel.inputValue('#concept'), 'Enzyme inhibition (1A)');
    assert.equal(await panel.inputValue('#secs'), '92');                                   // page's "Time Spent"
    assert.equal(await panel.locator('#conf button.on').getAttribute('data-v'), '2');      // flagged on the page → Unsure
    assert.equal(await panel.locator('#secs.auto, #qid.auto, #concept.auto').count(), 3);  // marked as filled from page
    assert.equal(await panel.inputValue('#reason'), '');                                     // never invented
    await panel.click('#conf button[data-v="4"]');
    await panel.click('#logq');
    await panel.waitForFunction(() => document.getElementById('toast').textContent.includes('Missed'));
    const a = app.db.prepare('SELECT a.my_answer, a.correct_answer, a.confidence, a.correct, q.external_id, q.concept_id, q.source FROM question_attempt a JOIN question_record q ON q.id=a.question_id').get();
    assert.deepEqual({ ...a }, { my_answer: 'B', correct_answer: 'C', confidence: 4, correct: 0, external_id: '48213', concept_id: 'enzyme-inhibition', source: 'other' });
    assert.equal(app.db.prepare('SELECT seconds FROM question_attempt').get().seconds, 92);
    assert.equal(app.db.prepare('SELECT count(*) n FROM question_record WHERE stem_note IS NOT NULL').get().n, 0); // question text never stored
  });
  await step('"Why was I wrong?" sends the whole question to the tutor as context', async () => {
    await panel.click('#whywrong');
    await panel.waitForFunction(() => document.getElementById('answer').textContent.includes('Stub tutor answer'));
    const sent = JSON.stringify(aiRequests.at(-1));
    for (const s of ['maximum rate is unchanged', 'C. A competitive inhibitor', 'Student chose: B', 'I picked B but the answer is C']) assert.ok(sent.includes(s), `tutor context missing: ${s}`);
  });
  await step('turning off "Include this page" keeps page text out of the AI request', async () => {
    await panel.uncheck('#sendpage');
    await panel.fill('#ask', 'what is Km');
    const before = aiRequests.length;
    await panel.click('#asktutor');
    for (let i = 0; i < 50 && aiRequests.length === before; i++) await new Promise(r => setTimeout(r, 100));
    assert.equal(aiRequests.length, before + 1, 'tutor request was not sent');
    const sent = JSON.stringify(aiRequests.at(-1));
    assert.ok(sent.includes('what is Km'));
    assert.ok(!sent.includes('maximum rate is unchanged'), 'page text leaked with the toggle off');
    await panel.check('#sendpage');
  });
  await step('highlighted text fills the card; card reaches Anki via the app', async () => {
    await panel.click('.tabs button[data-tab=card]');
    await panel.waitForFunction(() => document.getElementById('front').value.includes('Competitive'));
    await panel.fill('#back', 'Km up, Vmax same');
    await panel.fill('#tags', 'enzymes');
    await panel.click('#addcard');
    await panel.waitForSelector('#toast.show');
    assert.equal(notes.length, 1);
    assert.equal(notes[0].fields.Back, 'Km up, Vmax same');
  });
  await step('next question (no reload): fields reset, then fill themselves as you answer, including an Anki card and tags', async () => {
    await sitePage.evaluate(() => getSelection().removeAllRanges());
    await sitePage.frameLocator('#f').locator('main').evaluate(m => { m.innerHTML = `<div>Question Id: 50001</div><p>Light passes from air into glass. Which quantity stays the same as it crosses the boundary?</p>
      <ol><li>A. Wavelength</li><li>B. Speed</li><li class="option">C. Frequency</li><li>D. Direction</li></ol>`; });
    await panel.waitForFunction(() => document.getElementById('detected').textContent.includes('ID 50001'), null, { timeout: 14000 });
    await panel.click('.tabs button[data-tab=log]');
    assert.equal(await panel.inputValue('#qid'), '50001');
    assert.equal(await panel.locator('#mine button.on').count(), 0);  // no stale answer from the previous question
    assert.equal(await panel.inputValue('#secs'), '');                 // not answered yet
    await new Promise(r => setTimeout(r, 3200));                       // "think" for ~3 s, then answer on the page
    await sitePage.frameLocator('#f').locator('main').evaluate(m => {
      m.querySelectorAll('li')[1].innerHTML = '<input type="radio" checked> B. Speed';
      m.querySelectorAll('li')[2].className = 'option correct-answer';
      m.insertAdjacentHTML('beforeend', '<h3>Explanation</h3><p>Correct answer: C. Frequency is set by the source and does not change at a boundary.</p>');
    });
    await panel.waitForFunction(() => document.getElementById('secs').value !== '', null, { timeout: 14000 });
    const secs = +(await panel.inputValue('#secs'));
    assert.ok(secs >= 3 && secs <= 12, `measured ${secs}s`);           // timed by the panel (page shows no timer)
    assert.equal(await panel.locator('#mine button.on').innerText(), 'B');
    assert.equal(await panel.locator('#keyans button.on').innerText(), 'C');
    await panel.click('.tabs button[data-tab=card]');
    await panel.waitForFunction(() => document.getElementById('back').value === 'Frequency', null, { timeout: 14000 });
    assert.equal(await panel.inputValue('#front'), 'What stays constant when light enters glass?');
    assert.match(await panel.inputValue('#tags'), /missed/);
    assert.match(await panel.locator('#cardhint').innerText(), /AI/);
    const sent = JSON.stringify(aiRequests.at(-1));
    assert.ok(sent.includes('Frequency is set by the source'), 'card request should include the explanation');
    await panel.setViewportSize({ width: 380, height: 760 }); await panel.waitForTimeout(400);
    await panel.screenshot({ path: 'screenshots/09-ext-autocard.png' });
  });
  await step('idle page: periodic ticks only run the cheap probe (no full re-read) and pause while the panel is hidden', async () => {
    await panel.evaluate(() => { window.__calls = []; const orig = chrome.scripting.executeScript.bind(chrome.scripting);
      chrome.scripting.executeScript = o => { window.__calls.push(o.func.name); return orig(o); }; });
    await panel.waitForTimeout(9500); // > 2 ticks at the 4 s cadence
    const calls = await panel.evaluate(() => window.__calls);
    assert.ok(calls.filter(n => n === 'probePage').length >= 2, 'probe runs on each tick: ' + calls);
    assert.equal(calls.filter(n => n === 'readPage').length, 0, 'unchanged page must not be fully re-read: ' + calls);
    await panel.evaluate(() => { window.__calls = []; Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); });
    await panel.waitForTimeout(8500);
    assert.deepEqual(await panel.evaluate(() => window.__calls), [], 'hidden panel does no work');
    await panel.evaluate(() => { delete document.visibilityState; });
  });

  await step('foreign web origins are refused by the app', async () => {
    const st = await sitePage.evaluate(async () => (await fetch('http://127.0.0.1:4317/api/ext/info', { method: 'POST', headers: { 'x-ascend-token': 'x' } }).catch(() => ({ status: 'blocked' }))).status);
    assert.ok(st === 403 || st === 'blocked', `got ${st}`);
  });
  // real side-panel width, both themes, each tab
  await panel.setViewportSize({ width: 380, height: 760 });
  for (const scheme of ['dark', 'light']) {
    await panel.emulateMedia({ colorScheme: scheme });
    for (const tab of ['card', 'log', 'tutor']) {
      await panel.click(`.tabs button[data-tab=${tab}]`);
      await panel.waitForTimeout(300); // let the tab fade-in finish
      await panel.screenshot({ path: `screenshots/09-ext-${scheme}-${tab}.png` });
    }
    const over = await panel.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(over <= 0, `horizontal overflow ${over}px`);
  }
  await step('when the app is newer and a reload did not help, the panel shows where to load the extension from', async () => {
    const fake = route => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({ app: 'MCAT Ascend', version: '99.0.0', extension_dir: 'D:\\MCAT\\MCAT Ascend Data\\extension' }) });
    await ctx.route('**/api/ext/info', fake);
    await panel.evaluate(() => chrome.storage.local.set({ lastReloadFor: '99.0.0' })); // already reloaded once for this version
    await panel.reload();
    await panel.waitForSelector('#extupdate:not([hidden])');
    assert.match(await panel.locator('#extupdatepath').innerText(), /MCAT Ascend Data/);
    await ctx.unroute('**/api/ext/info', fake);
  });
  console.log(`\n${passed} extension steps passed`);
} finally { await ctx.close(); app.server.close(); site.close(); }
