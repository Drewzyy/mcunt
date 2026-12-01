// Page reader. Injected into every frame of the active tab while the side panel is open.
// Pure function of the DOM: returns a structured snapshot. Stores nothing, sends nothing by itself.
// Must stay self-contained (chrome.scripting serializes the function).
export function readPage() {
  const clean = s => String(s || '').replace(/ /g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*\n+/g, '\n\n').trim();
  const visible = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const host = location.hostname.replace(/^www\./, '');

  // Main content: prefer semantic containers, fall back to body. Drop nav/chrome.
  const root = document.querySelector('main, [role="main"], article, #main, .main-content') || document.body;
  let text = '';
  if (root) {
    const clone = root.cloneNode(true);
    clone.querySelectorAll('script, style, noscript, nav, header, footer, aside, [role="navigation"], [aria-hidden="true"]').forEach(n => n.remove());
    text = clean(root === document.body ? document.body.innerText : (root.innerText || clone.textContent));
  }
  const selection = clean(String(getSelection() || ''));

  // Answer choices: elements or lines that start with A–E markers.
  const choices = {};
  const choiceRe = /^\s*\(?([A-E])[\).:]\s+([\s\S]{1,400})$/;
  for (const el of document.querySelectorAll('li, label, [role="radio"], [class*="choice" i], [class*="answer" i], [class*="option" i], tr, div, p')) {
    if (el.children.length > 6 || !visible(el)) continue;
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
  const kind = sequential ? (passage ? 'passage-question' : 'question') : text.length > 1500 ? 'article' : 'page';
  return {
    url: location.href, host, title: document.title, frame: window !== window.top,
    kind, stem, passage, choices: Object.fromEntries(letters.map(l => [l, choices[l].text])), chosen, correct, qid,
    position: pos ? `${pos[1]} of ${pos[2]}` : null, hasExplanation, selection, text: text.slice(0, 30000), length: text.length,
  };
}
