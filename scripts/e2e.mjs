// End-to-end: boots the real server on a temp data dir and drives the UI in Chromium.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs').catch(() => import('playwright'))); }

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-e2e-'));
const shots = path.resolve('screenshots'); fs.mkdirSync(shots, { recursive: true });
const vaultDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ascend-e2e-vault-'));
fs.cpSync(path.resolve('vault'), vaultDir, { recursive: true });
// Claude Code is stubbed as "not installed" so the run is deterministic and never spends the developer's plan.
const claude = { run: async () => { throw Object.assign(new Error('Claude Code is not installed'), { code: 'not_installed', status: 412 }); },
  status: async () => ({ installed: false, version: null, signed_in: false, error: 'Claude Code is not installed (the `claude` command was not found).' }) };
const app = createApp({ dataDir, vaultDir, claude });
await new Promise(r => app.server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${app.server.address().port}`;
const browser = await chromium.launch();
const errors = [];
let passed = 0;
const step = async (name, fn) => { await fn(); passed++; console.log('ok -', name); };
try {
  const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  await step('API rejects missing token and foreign Host', async () => {
    assert.equal((await fetch(base + '/api/profile')).status, 401);
    const http = await import('node:http');
    const st = await new Promise(r => http.get({ host: '127.0.0.1', port: app.server.address().port, path: '/api/profile', headers: { host: 'evil.com' } }, res => r(res.statusCode)));
    assert.equal(st, 421);
  });

  await step('first launch shows tour; skip persists', async () => {
    await page.goto(base);
    await page.waitForSelector('.tour-pop');
    await page.screenshot({ path: `${shots}/01-tour.png` });
    await page.click('text=Skip tour');
    await page.reload(); await page.waitForTimeout(700);
    assert.equal(await page.locator('.tour-pop').count(), 0);
  });

  await step('settings: profile, rest days, resource', async () => {
    await page.click('nav >> text=Settings');
    await page.fill('#s-name', 'Andrew'); await page.fill('#s-exam_date', '2027-04-24');
    await page.fill('#s-target_score', '520'); await page.fill('#s-daily_hours', '5');
    await page.click('text=Save profile');
    await page.waitForSelector('#countdown .big');
    await page.fill('#r-prov', 'UWorld'); await page.fill('#r-name', 'Qbank'); await page.fill('#r-exp', '2027-03-01');
    await page.fill('#r-total', '2900'); await page.fill('#r-done', '400');
    await page.click('text=Add resource');
    await page.waitForSelector('td:has-text("UWorld · Qbank")');
  });

  await step('log a confident miss and a correct attempt', async () => {
    await page.click('nav >> text=Question Lab');
    await page.selectOption('#l-concept', 'enzyme-inhibition');
    await page.selectOption('#l-correct', '0'); await page.selectOption('#l-conf', '4');
    await page.fill('#l-mine', 'C'); await page.fill('#l-key', 'A'); await page.fill('#l-why', 'Thought Vmax drops for competitive');
    await page.click('.chip:has-text("conceptual misunderstanding")');
    await page.click('text=Log attempt');
    await page.waitForSelector('text=Sent to Missed Questions');
    await page.selectOption('#l-concept', 'operant-conditioning');
    await page.selectOption('#l-correct', '1'); await page.click('text=Log attempt');
    await page.waitForTimeout(300);
  });

  await step('diagnose the miss in Missed Questions', async () => {
    await page.click('nav >> text=Missed Questions');
    await page.click('text=Enzyme inhibition');
    await page.fill('[data-k=why_wrong]', 'Mixed up competitive and noncompetitive');
    await page.fill('[data-k=corrected_understanding]', 'Competitive: Km up, Vmax unchanged');
    await page.screenshot({ path: `${shots}/04-missed.png` });
    await page.click('text=Save diagnosis');
    await page.waitForSelector('text=Awaiting proof');
  });

  await step('mission has data-driven tasks with reasons and can be checked off', async () => {
    await page.click('nav >> text=Daily Checklist');
    await page.click('text=Regenerate');
    await page.waitForSelector('text=Mission rebuilt');
    await page.waitForSelector('.task .why');
    const txt = await page.locator('main').innerText();
    assert.match(txt, /Why:/); assert.match(txt, /UWorld: \d+ questions/);
    await page.locator('.task input[type=checkbox]').first().check();
    await page.waitForSelector('.task.done');
    await page.screenshot({ path: `${shots}/03-mission.png` });
  });

  await step('import plan file: checklist, coach mood, schedule', async () => {
    await page.click('nav >> text=Settings');
    await page.setInputFiles('input[type=file][accept^=".html"]', path.resolve('tests/fixtures/command-center.html'));
    await page.click('button:has-text("Import"):not(:has-text("plan"))');
    await page.waitForSelector('text=Import report');
    const rep = await page.locator('main').innerText();
    assert.match(rep, /4 days, 7 plan items/); assert.match(rep, /2 coach images/);
    assert.doesNotMatch(rep, /Filled in/); // exam date + target were already set by the user
    assert.match(await page.locator('#countdown').innerText(), /Apr 24/);
    await page.click('nav >> text=Daily Checklist');
    await page.waitForSelector('.coach-dock .coach-name:has-text("Turtle")');
    await page.waitForSelector('.coach-img');
    await page.screenshot({ path: `${shots}/08-checklist.png`, fullPage: true });
    await page.click('nav >> text=Daily Schedule');
    await page.waitForSelector('main h1:has-text("Daily Schedule")');
  });

  await step('import question tracker xlsx from Settings', async () => {
    await page.click('nav >> text=Settings');
    await page.setInputFiles('input[type=file][accept^=".xlsx"]', path.resolve('tests/fixtures/q-tracker.xlsx'));
    await page.locator('.card:has-text("Import your question tracker") button:has-text("Import")').click();
    await page.waitForSelector('text=6 graded questions read');
    const t = await page.locator('main').innerText();
    assert.match(t, /Skipped 1 row/); assert.match(t, /Not matched/);
    await page.screenshot({ path: `${shots}/10-tracker-import.png`, fullPage: true });
  });

  await step('exam logging validates section sums', async () => {
    await page.click('nav >> text=Full-Length Exams');
    await page.fill('#e-date', '2026-11-15'); await page.fill('#e-cp', '127'); await page.fill('#e-cars', '126'); await page.fill('#e-bb', '128'); await page.fill('#e-ps', '129');
    await page.click('text=Log exam'); await page.waitForSelector('td:has-text("510")');
  });

  await step('dashboard reflects real records', async () => {
    await page.click('nav >> text=Dashboard');
    await page.waitForSelector('text=Latest full-length');
    const t = await page.locator('main').innerText();
    assert.match(t, /510/); assert.match(t, /50% correct/);
    await page.screenshot({ path: `${shots}/02-dashboard-light.png`, fullPage: true });
  });

  await step('dark mode applies and persists', async () => {
    await page.click('nav >> text=Settings'); await page.click('.chip:has-text("dark")');
    await page.waitForTimeout(300); await page.reload(); await page.waitForSelector('text=Latest full-length').catch(() => {});
    assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
    await page.click('nav >> text=Dashboard'); await page.waitForSelector('text=Latest full-length');
    await page.screenshot({ path: `${shots}/02-dashboard-dark.png`, fullPage: true });
  });

  await step('info icon opens explanation', async () => {
    await page.locator('.info').first().click();
    await page.waitForSelector('.modal'); await page.click('.modal >> text=Close');
  });

  await step('vault search returns indexed note and opens it', async () => {
    await page.click('nav >> text=Obsidian');
    await page.fill('input[aria-label="Search vault"]', 'competitive inhibitor Km');
    await page.waitForSelector('main a:has-text("Enzyme Inhibition")');
    await page.click('main a:has-text("Enzyme Inhibition")'); await page.waitForSelector('.modal .note-body');
    await page.keyboard.press('Escape');
  });

  await step('sync writes this device file into the vault', async () => {
    await page.click('button:has-text("Sync now")');
    await page.waitForSelector('text=Synced.');
    const files = fs.readdirSync(path.join(vaultDir, 'MCAT Ascend Sync'));
    assert.equal(files.filter(f => f.endsWith('.md')).length, 1);
    const txt = fs.readFileSync(path.join(vaultDir, 'MCAT Ascend Sync', files.find(f => f.endsWith('.md'))), 'utf8');
    assert.match(txt, /"external_id"|"attempts":\[\{/);
    await page.screenshot({ path: `${shots}/07-sync.png`, fullPage: true });
  });

  await step('tutor without Claude Code streams honest offline answer with citations', async () => {
    await page.keyboard.press('Control+/');
    await page.fill('#tq', 'why does a competitive inhibitor raise Km');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.msg:has-text("Claude Code is not installed")');
    await page.waitForSelector('.meta button:has-text("Enzyme Inhibition")');
    await page.screenshot({ path: `${shots}/05-tutor.png` });
  });

  await step('mobile layout has no horizontal scroll', async () => {
    const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await m.goto(base + '/#dashboard'); await m.waitForSelector('text=Latest full-length');
    const over = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await m.screenshot({ path: `${shots}/06-mobile.png`, fullPage: true });
    assert.ok(over <= 1, `overflow ${over}px`);
  });

  for (const r of ['curriculum', 'anki', 'analytics', 'videos', 'help', 'tutor']) await step(`route ${r} renders`, async () => {
    await page.goto(`${base}/#${r}`); await page.waitForSelector('main h1');
    assert.equal(await page.locator('main:has-text("Something went wrong")').count(), 0);
  });

  assert.deepEqual(errors, [], 'browser console errors');
  console.log(`\n${passed} e2e steps passed; screenshots in ${shots}`);
} finally { await browser.close(); app.server.close(); }
