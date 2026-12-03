// Math for the interactive labs. Pure functions, no DOM: the browser imports this file and tests/labs.test.js runs it under Node.
// These are SIMPLIFIED TEACHING MODELS (see each section), meant for intuition and for checking your own work, not exam-exact numbers.

// ---------- (a) Amino acid net charge vs pH (Henderson-Hasselbalch, one pKa per ionizable group) ----------
// pKa source: Wikipedia, "Proteinogenic amino acid" (en.wikipedia.org/wiki/Proteinogenic_amino_acid), page text read on 2026-12-03.
// pK1 (alpha-COOH) and pK2 (alpha-NH3+) are that page's table; side-chain pKa are its "Side-chain properties" column, which cites
// Thurlkill et al. 2006 (Asp, Cys, Glu, His, Lys, Tyr; free residue in an alanine pentapeptide) and Pace et al. 2009 (Arg).
// Textbooks differ by a few tenths of a pH unit, and an MCAT passage's own values always take precedence over this table.
export const PKA_SOURCE = 'Wikipedia "Proteinogenic amino acid" (pK1, pK2, side chains), side-chain values cited there from Thurlkill et al. 2006 and Pace et al. 2009; read 2026-12-03. Other textbooks differ by a few tenths; use the values in your passage when it gives them.';
export const AMINO_ACIDS = [
  { abbr: 'Ala', name: 'Alanine', pK1: 2.35, pK2: 9.87 },
  { abbr: 'Arg', name: 'Arginine', pK1: 1.82, pK2: 8.99, pKR: 12.3, side: 'base' },
  { abbr: 'Asn', name: 'Asparagine', pK1: 2.14, pK2: 8.72 },
  { abbr: 'Asp', name: 'Aspartic acid', pK1: 1.99, pK2: 9.9, pKR: 3.67, side: 'acid' },
  { abbr: 'Cys', name: 'Cysteine', pK1: 1.92, pK2: 10.7, pKR: 8.55, side: 'acid' },
  { abbr: 'Gln', name: 'Glutamine', pK1: 2.17, pK2: 9.13 },
  { abbr: 'Glu', name: 'Glutamic acid', pK1: 2.1, pK2: 9.47, pKR: 4.25, side: 'acid' },
  { abbr: 'Gly', name: 'Glycine', pK1: 2.35, pK2: 9.78 },
  { abbr: 'His', name: 'Histidine', pK1: 1.8, pK2: 9.33, pKR: 6.54, side: 'base' },
  { abbr: 'Ile', name: 'Isoleucine', pK1: 2.32, pK2: 9.76 },
  { abbr: 'Leu', name: 'Leucine', pK1: 2.33, pK2: 9.74 },
  { abbr: 'Lys', name: 'Lysine', pK1: 2.16, pK2: 9.06, pKR: 10.4, side: 'base' },
  { abbr: 'Met', name: 'Methionine', pK1: 2.13, pK2: 9.28 },
  { abbr: 'Phe', name: 'Phenylalanine', pK1: 2.2, pK2: 9.31 },
  { abbr: 'Pro', name: 'Proline', pK1: 1.95, pK2: 10.64 },
  { abbr: 'Ser', name: 'Serine', pK1: 2.19, pK2: 9.21 },
  { abbr: 'Thr', name: 'Threonine', pK1: 2.09, pK2: 9.1 },
  { abbr: 'Trp', name: 'Tryptophan', pK1: 2.46, pK2: 9.41 },
  { abbr: 'Tyr', name: 'Tyrosine', pK1: 2.2, pK2: 9.21, pKR: 9.84, side: 'acid' },
  { abbr: 'Val', name: 'Valine', pK1: 2.39, pK2: 9.74 },
];
export const aminoAcid = abbr => AMINO_ACIDS.find(a => a.abbr.toLowerCase() === String(abbr).toLowerCase()) || null;

/** Fraction of a group in its deprotonated form at this pH: 1 / (1 + 10^(pKa - pH)) (Henderson-Hasselbalch). */
export const fractionDeprotonated = (pKa, pH) => 1 / (1 + Math.pow(10, pKa - pH));

/** The ionizable groups of an amino acid with the charge each carries when fully protonated (+1 for bases) or deprotonated (-1 for acids). */
export function groups(aa) {
  const g = [{ label: 'α-COOH', pKa: aa.pK1, kind: 'acid' }, { label: 'α-NH3+', pKa: aa.pK2, kind: 'base' }];
  if (aa.pKR != null) g.push({ label: 'side chain', pKa: aa.pKR, kind: aa.side });
  return g;
}
/** Charge on one group: an acid is 0 when protonated and -1 when deprotonated; a base is +1 when protonated and 0 when deprotonated. */
export const groupCharge = (kind, pKa, pH) => { const d = fractionDeprotonated(pKa, pH); return kind === 'acid' ? -d : 1 - d; };
export const netCharge = (aa, pH) => groups(aa).reduce((s, g) => s + groupCharge(g.kind, g.pKa, pH), 0);

/** pH at which the net charge is zero (net charge falls monotonically with pH, so bisection is exact to the tolerance). */
export function isoelectricPoint(aa, tol = 1e-9) {
  let lo = -2, hi = 16;
  while (hi - lo > tol) { const mid = (lo + hi) / 2; if (netCharge(aa, mid) > 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
/** The textbook shortcut: average the two pKa values that flank the neutral species (the two lowest pKa for an acidic side chain, the two highest for a basic one). Used in tests as a cross-check. */
export function pIShortcut(aa) {
  const p = groups(aa).map(g => g.pKa).sort((a, b) => a - b);
  if (p.length === 2) return (p[0] + p[1]) / 2;
  return aa.side === 'acid' ? (p[0] + p[1]) / 2 : (p[1] + p[2]) / 2;
}
export function chargeCurve(aa, { from = 0, to = 14, step = 0.1 } = {}) {
  const pts = [];
  for (let i = 0; from + i * step <= to + 1e-9; i++) { const pH = Math.round((from + i * step) * 1e6) / 1e6; pts.push({ pH, charge: netCharge(aa, pH) }); }
  return pts;
}

// ---------- (b) Michaelis-Menten with reversible inhibitors ----------
// Simplified model: one substrate, one site, steady state, reversible inhibitor, no substrate inhibition, no cooperativity.
//   v = Vmax[S] / (α Km + α'[S]),  α = 1 + [I]/Ki  (inhibitor binds free enzyme),  α' = 1 + [I]/Ki'  (inhibitor binds the E·S complex)
//   competitive: α' = 1 | uncompetitive: α = 1 | pure noncompetitive: α = α' (Ki = Ki') | mixed: both, with Ki ≠ Ki'
export const INHIBITION_TYPES = ['none', 'competitive', 'uncompetitive', 'noncompetitive', 'mixed'];
const pos = (x, name) => { if (!(Number.isFinite(x) && x > 0)) throw new RangeError(`${name} must be a positive number`); return x; };
const nonneg = (x, name) => { if (!(Number.isFinite(x) && x >= 0)) throw new RangeError(`${name} must be zero or more`); return x; };

export function inhibitionFactors({ type = 'none', I = 0, Ki = 1, KiPrime }) {
  if (!INHIBITION_TYPES.includes(type)) throw new RangeError('unknown inhibition type');
  nonneg(I, '[I]');
  if (type === 'none' || I === 0) return { alpha: 1, alphaPrime: 1 };
  pos(Ki, 'Ki');
  const a = 1 + I / Ki;
  if (type === 'competitive') return { alpha: a, alphaPrime: 1 };
  if (type === 'uncompetitive') return { alpha: 1, alphaPrime: a };
  if (type === 'noncompetitive') return { alpha: a, alphaPrime: a };
  return { alpha: a, alphaPrime: 1 + I / pos(KiPrime ?? Ki * 4, "Ki'") }; // mixed
}
export function apparent({ Vmax, Km, ...inh }) {
  pos(Vmax, 'Vmax'); pos(Km, 'Km');
  const { alpha, alphaPrime } = inhibitionFactors(inh);
  return { alpha, alphaPrime, Vmax_app: Vmax / alphaPrime, Km_app: alpha * Km / alphaPrime };
}
export function rate(S, params) {
  nonneg(S, '[S]');
  const { Vmax, Km } = params, { alpha, alphaPrime } = inhibitionFactors(params);
  pos(Vmax, 'Vmax'); pos(Km, 'Km');
  return Vmax * S / (alpha * Km + alphaPrime * S);
}
/** v vs [S], evenly spaced from 0 to Smax. */
export function rateCurve(params, { Smax, n = 60 } = {}) {
  Smax = Smax ?? params.Km * 8;
  return Array.from({ length: n + 1 }, (_, i) => { const S = Smax * i / n; return { S, v: rate(S, params) }; });
}
/** Lineweaver-Burk: 1/v = (α Km / Vmax)(1/[S]) + α'/Vmax. */
export function lineweaverBurk(params) {
  const { alpha, alphaPrime } = inhibitionFactors(params), { Vmax, Km } = params;
  pos(Vmax, 'Vmax'); pos(Km, 'Km');
  const slope = alpha * Km / Vmax, yIntercept = alphaPrime / Vmax;
  return { slope, yIntercept, xIntercept: -yIntercept / slope };
}
export function lineweaverBurkPoints(params, { invSmin, invSmax, n = 40 } = {}) {
  const { slope, yIntercept, xIntercept } = lineweaverBurk(params);
  const lo = invSmin ?? Math.min(xIntercept * 1.2, -1 / params.Km), hi = invSmax ?? 6 / params.Km;
  return { slope, yIntercept, xIntercept, points: Array.from({ length: n + 1 }, (_, i) => { const x = lo + (hi - lo) * i / n; return { invS: x, invV: slope * x + yIntercept }; }) };
}
/** What the inhibitor does to the apparent constants, in words that match the usual MCAT summary. */
export const INHIBITION_SUMMARY = {
  none: 'No inhibitor: Vmax and Km are as entered.',
  competitive: 'Competitive: Km(app) rises, Vmax unchanged. Lines meet on the y-axis. Overcome by more substrate.',
  uncompetitive: 'Uncompetitive: Vmax(app) and Km(app) both fall by the same factor. Parallel lines.',
  noncompetitive: 'Noncompetitive (pure): Vmax(app) falls, Km unchanged. Lines meet on the x-axis.',
  mixed: 'Mixed: Vmax(app) falls and Km(app) changes (up if the inhibitor prefers free enzyme, i.e. Ki < Ki\'). Lines meet off both axes.',
};

// ---------- (c) DC resistor circuit, ideal source and ideal resistors ----------
export function circuit({ V, R, mode }) {
  if (!['series', 'parallel'].includes(mode)) throw new RangeError('mode must be series or parallel');
  if (!Number.isFinite(V) || V < 0) throw new RangeError('V must be zero or more');
  if (!Array.isArray(R) || R.length < 1 || R.length > 3) throw new RangeError('give one to three resistors');
  R.forEach((r, i) => pos(r, `R${i + 1}`));
  const Req = mode === 'series' ? R.reduce((a, r) => a + r, 0) : 1 / R.reduce((a, r) => a + 1 / r, 0);
  const I = V / Req;
  const parts = R.map((r, i) => { const v = mode === 'series' ? I * r : V, cur = v / r; return { name: `R${i + 1}`, R: r, I: cur, V: v, P: v * cur }; });
  return { mode, V, Req, I, P: V * I, parts, powerSum: parts.reduce((a, p) => a + p.P, 0) };
}
