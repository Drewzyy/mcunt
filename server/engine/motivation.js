// Motivation panel. Every number comes from stored records (question attempts, drill attempts, plan items, streak).
// Nothing is estimated or invented; when there is no data the field is null and the UI says so.
import { today, streakInfo } from './services.js';

const day = (now, back) => { const d = new Date(now); d.setDate(d.getDate() - back); return today(d); };

export function motivation(db, now = new Date()) {
  const t = today(now), w0 = day(now, 6), w1s = day(now, 13), w1e = day(now, 7);
  // Bucket by local day in JS (same rule as streakInfo); SQLite date() would bucket evening study into UTC tomorrow.
  const localDay = ts => { const x = String(ts); return today(new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(x) ? x : x.replace(' ', 'T') + 'Z')); };
  const rows = db.prepare('SELECT attempted_at t, correct c FROM question_attempt WHERE attempted_at IS NOT NULL').all().map(r => ({ d: localDay(r.t), c: r.c ? 1 : 0 }));
  const qa = (from, to) => rows.reduce((a, r) => (r.d >= from && r.d <= to ? { n: a.n + 1, c: a.c + r.c } : a), { n: 0, c: 0 });
  const tw = qa(w0, t), lw = qa(w1s, w1e);
  const pct = r => r.n ? Math.round((100 * r.c) / r.n) : null;
  const byDay = {}; for (const r of rows) byDay[r.d] = (byDay[r.d] || 0) + 1;
  const best = Object.entries(byDay).map(([d, n]) => ({ d, n })).sort((a, b) => b.n - a.n || (a.d < b.d ? 1 : -1))[0] || null;
  const todayQ = qa(t, t).n;
  const plan = db.prepare("SELECT count(*) n, coalesce(sum(done_at IS NOT NULL),0) done FROM plan_item WHERE date=? AND coalesce(status,'') != 'dropped' AND cat != 'life'").get(t);
  let mastered = 0;
  try { mastered = db.prepare('SELECT count(DISTINCT concept_id) n FROM drill_attempt WHERE mastered=1').get().n; } catch {}
  const st = streakInfo(db, now);
  const wins = [];
  if (st.streak >= 3) wins.push(`${st.streak} study days in a row.`);
  if (tw.n && lw.n && tw.n > lw.n) wins.push(`${tw.n - lw.n} more questions than the week before.`);
  if (pct(tw) != null && pct(lw) != null && pct(tw) > pct(lw)) wins.push(`Accuracy up ${pct(tw) - pct(lw)} points over last week.`);
  if (best && best.d === t && best.n > 0) wins.push(`Today is your best question day so far (${best.n}).`);
  if (plan.n && plan.done === plan.n) wins.push('Everything on today\'s plan is done.');
  let next = null;
  if (plan.n > plan.done) next = `${plan.n - plan.done} plan item(s) left today. Finish the next one before anything else.`;
  else if (!todayQ) next = 'No questions logged today yet. Ten questions keeps the streak and the data honest.';
  return {
    streak: st.streak, last7: st.last7,
    this_week: { questions: tw.n, accuracy: pct(tw) }, last_week: { questions: lw.n, accuracy: pct(lw) },
    today: { questions: todayQ, plan_done: plan.done, plan_total: plan.n },
    best_day: best && best.n ? best : null, drill_mastered: mastered, wins, next,
  };
}
