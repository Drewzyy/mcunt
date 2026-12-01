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
const app = createApp({ dataDir, vaultDir, anki: new AnkiClient('http://x', ankiFetch) });
await new Promise(r => app.server.listen(4317, '127.0.0.1', r));

// a page to act as an MCAT site with selectable text
const site = http.createServer((_, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end('<title>Practice</title><p id="t">Competitive inhibitors raise apparent Km; Vmax is unchanged.</p>'); });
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
  await step('selection from the page fills the card; card reaches Anki via the app', async () => {
    await sitePage.bringToFront();
    // the panel reads the active tab; make the site tab active for the query then return
    await panel.evaluate(async () => { const [t] = await chrome.tabs.query({ url: 'http://127.0.0.1/*' }); await chrome.tabs.update(t.id, { active: true }); });
    await panel.click('#grab');
    await panel.waitForFunction(() => document.getElementById('front').value.includes('Competitive'));
    await panel.fill('#back', 'Km up, Vmax same');
    await panel.fill('#tags', 'enzymes');
    await panel.click('#addcard');
    await panel.waitForSelector('#toast.show');
    assert.equal(notes.length, 1);
    assert.equal(notes[0].fields.Back, 'Km up, Vmax same');
    assert.ok(notes[0].tags.includes('mcat-ascend') && notes[0].tags.includes('enzymes'));
  });
  await step('log a question from the panel lands in Missed Questions', async () => {
    await panel.click('.tabs button[data-tab=log]');
    await panel.fill('#qid', 'X1');
    await panel.fill('#concept', 'Enzyme inhibition (1A)');
    await panel.click('#mine button[data-v=C]'); await panel.click('#keyans button[data-v=A]');
    await panel.click('#conf button[data-v="4"]');
    await panel.click('#logq');
    await panel.waitForFunction(() => document.getElementById('toast').textContent.includes('Missed'));
    const n = app.db.prepare("SELECT count(*) n FROM missed_review").get().n;
    assert.equal(n, 1);
    const a = app.db.prepare('SELECT my_answer, correct_answer, confidence, correct FROM question_attempt').get();
    assert.deepEqual({ ...a }, { my_answer: 'C', correct_answer: 'A', confidence: 4, correct: 0 });
  });
  await step('tutor answers (offline mode without API key) with vault context', async () => {
    await panel.click('.tabs button[data-tab=tutor]');
    await panel.fill('#ask', 'why does a competitive inhibitor raise Km');
    await panel.click('#asktutor');
    await panel.waitForFunction(() => document.getElementById('answer').textContent.includes('Enzyme Inhibition'));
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
  console.log(`\n${passed} extension steps passed`);
} finally { await ctx.close(); app.server.close(); site.close(); }
