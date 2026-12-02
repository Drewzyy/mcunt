// Page reader. Injected into every frame of the active tab while the side panel is open.
// Pure function of the DOM: returns a structured snapshot. Stores nothing, sends nothing by itself.
// Must stay self-contained (chrome.scripting serializes the function).

/**
 * Cheap change probe, run in every frame before the full read: a handful of O(1)/O(n-small) lookups, no layout, no cloning, no regexes.
 * The side panel only runs readPage when the combined signature differs from the last one (or the user pressed Re-read).
 * Self-contained for chrome.scripting.
 */
export function probePage() {
  const root = document.querySelector('main, [role="main"], article, #main, .main-content') || document.body;
  const state = document.querySelectorAll('input:checked, [aria-checked="true"], [aria-selected="true"], [aria-pressed="true"]').length;
  return { url: location.href, len: root ? (root.textContent || '').length : 0, state, sel: String(getSelection() || '').length,
    title: document.title, vis: document.visibilityState };
}

export function readPage() {
  const CAP = 30000; // text handed to the regexes below; huge pages are never fully scanned
  const clean = s => String(s || '').replace(/ /g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*\n+/g, '\n\n').trim();
  const visible = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const host = location.hostname.replace(/^www\./, '');

  // Main content: prefer semantic containers, fall back to body. Drop nav/chrome.
  const root = document.querySelector('main, [role="main"], article, #main, .main-content') || document.body;
  let text = '', fullLength = 0;
  if (root) {
    let raw = root.innerText;
    if (!raw) { // no layout text (hidden/detached): fall back to the DOM text without nav/chrome, cloning only in this rare case
      const clone = root.cloneNode(true);
      clone.querySelectorAll('script, style, noscript, nav, header, footer, aside, [role="navigation"], [aria-hidden="true"]').forEach(n => n.remove());
      raw = clone.textContent;
    }
    raw = String(raw || '');
    fullLength = raw.length;
    text = clean(raw.slice(0, CAP * 2)).slice(0, CAP); // cap BEFORE the regexes; clean() shrinks whitespace so read twice the cap
  }
  const selection = clean(String(getSelection() || ''));

  // Answer choices: elements or lines that start with A–E markers.
  const choices = {};
  const choiceRe = /^\s*\(?([A-E])[\).:]\s+([\s\S]{1,400})$/;
  for (const el of document.querySelectorAll('li, label, [role="radio"], [class*="choice" i], [class*="answer" i], [class*="option" i], tr, div, p')) {
    if (el.children.length > 6 || (el.textContent || '').length > 600 || !visible(el)) continue; // cheap length test before layout work
    const t = clean(el.innerText);
    const m = choiceRe.exec(t);
    if (m && !t.includes('\n\n') && t.length < 420 && !choices[m[1]]) choices[m[1]] = { text: clean(m[2]), el };
  }
  if (Object.keys(choices).length < 3) for (const line of text.split('\n')) {
    const m = choiceRe.exec(line);
    if (m && !choices[m[1]] && line.length < 420) choices[m[1]] = { text: clean(m[2]) };
  }
  const letters = Object.keys(choices).sort();
  const sequential = letters.length >= 3 && letters.every((l, i) => l === 'ABCDE'[i]);

  // Which choice is chosen / correct: radio state, aria, and class names commonly used by qbanks.
  const letterOf = el => {
    for (const [l, c] of Object.entries(choices)) if (c.el && (c.el === el || c.el.contains(el) || el.contains(c.el))) return l;
    const m = choiceRe.exec(clean(el.innerText || el.closest('label,li,tr,div')?.innerText));
    return m?.[1] || null;
  };
  let chosen = null, correct = null;
  for (const el of document.querySelectorAll('input[type="radio"]:checked, [aria-checked="true"], [aria-selected="true"]')) { chosen ||= letterOf(el); }
  for (const el of document.querySelectorAll('[class]')) {
    const cls = typeof el.className === 'string' ? el.className : '';
    if (!cls || !visible(el)) continue;
    if (/(^|[\s_-])(correct|right)([\s_-]|$)|correct-answer|is-correct/i.test(cls) && !/incorrect|wrong/i.test(cls)) correct ||= letterOf(el);
    if (/(^|[\s_-])(selected|chosen|user-answer|your-answer)([\s_-]|$)/i.test(cls)) chosen ||= letterOf(el);
  }
  const ca = /correct answer(?: is)?[:\s]+\(?([A-E])\)?\b/i.exec(text); if (ca) correct ||= ca[1].toUpperCase();
  const ya = /your answer(?: was)?[:\s]+\(?([A-E])\)?\b/i.exec(text); if (ya) chosen ||= ya[1].toUpperCase();

  // Question id / position (UWorld: "Question Id: 12345"; AAMC/Blueprint: "Question 12 of 59").
  const qid = (/question\s*id[:#\s]*([A-Za-z0-9-]{3,})/i.exec(text) || /\bQID[:#\s]*(\d{3,})/i.exec(text))?.[1] || null;
  const pos = /question\s+(\d{1,3})\s+of\s+(\d{1,3})/i.exec(text);
  const hasExplanation = /\b(explanation|educational objective|rationale|solution)\b/i.test(text) && (correct != null || /correct answer/i.test(text));

  // Stem: text just before the first choice; passage: a long block before the stem.
  let stem = null, passage = null;
  if (sequential) {
    const firstChoice = `${letters[0]}`;
    const idx = text.search(new RegExp(`(^|\\n)\\s*\\(?${firstChoice}[\\).:]\\s`));
    if (idx > 0) {
      const before = text.slice(0, idx).trim();
      const parts = before.split(/\n\s*\n/).map(clean).filter(Boolean);
      stem = parts.at(-1)?.slice(-1200) || null;
      const rest = parts.slice(0, -1).join('\n\n');
      if (rest.length > 600) passage = rest.slice(-6000);
    }
  }
  // Explanation text (shown after answering on most qbanks).
  let explanation = null;
  const ex = /(?:^|\n)\s*(explanation|rationale|solution|educational objective)\b[:\s]*/i.exec(text);
  if (ex) explanation = clean(text.slice(ex.index + ex[0].length, ex.index + ex[0].length + 2500).split(/\n\s*time\s*spent/i)[0]) || null;

  // Time spent on this question, when the page shows it ("Time Spent: 1 min 32 sec", "Time spent 01:32", "1m 32s").
  let timeSpent = null;
  const ts = /time\s*spent[:\s]*(?:(\d{1,2}):(\d{2})(?::(\d{2}))?|(?:(\d+)\s*(?:min|m)\w*)?\s*(?:(\d+)\s*(?:sec|s)\w*)?)/i.exec(text);
  if (ts) {
    if (ts[1] != null) timeSpent = ts[3] != null ? +ts[1] * 3600 + +ts[2] * 60 + +ts[3] : +ts[1] * 60 + +ts[2];
    else if (ts[4] != null || ts[5] != null) timeSpent = (+ts[4] || 0) * 60 + (+ts[5] || 0);
    if (!(timeSpent > 0 && timeSpent < 4 * 3600)) timeSpent = null;
  }

  // Flagged / marked for review: an active flag control usually means the student was unsure.
  let flagged = false;
  for (const el of document.querySelectorAll('[aria-pressed="true"], [aria-checked="true"], input[type="checkbox"]:checked, [class*="flag" i], [class*="mark" i]')) {
    const label = (el.getAttribute('aria-label') || el.title || el.innerText || el.closest('label')?.innerText || '').toLowerCase();
    const cls = typeof el.className === 'string' ? el.className.toLowerCase() : '';
    const active = el.matches('[aria-pressed="true"], [aria-checked="true"], :checked') || /(flagged|marked|is-flagged|is-marked|active|selected)/.test(cls);
    if (active && /(flag|mark)/.test(label + ' ' + cls) && !/bookmark/.test(label + cls)) { flagged = true; break; }
  }

  const kind = sequential ? (passage ? 'passage-question' : 'question') : text.length > 1500 ? 'article' : 'page';
  return {
    url: location.href, host, title: document.title, frame: window !== window.top,
    kind, stem, passage, choices: Object.fromEntries(letters.map(l => [l, choices[l].text])), chosen, correct, qid,
    position: pos ? `${pos[1]} of ${pos[2]}` : null, hasExplanation, explanation, timeSpent, flagged, selection, text, length: Math.max(fullLength, text.length),
  };
}
