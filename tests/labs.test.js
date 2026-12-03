import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../web/labs-math.js';

const close = (a, b, tol = 1e-9, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b}, got ${a}`);
const aa = a => L.aminoAcid(a);

test('pKa table: 20 standard amino acids, each pKa in a chemically sensible range, side chains typed correctly', () => {
  assert.equal(L.AMINO_ACIDS.length, 20);
  assert.match(L.PKA_SOURCE, /Wikipedia/);
  for (const a of L.AMINO_ACIDS) {
    assert.ok(a.pK1 > 1.5 && a.pK1 < 3, a.abbr); assert.ok(a.pK2 > 8.5 && a.pK2 < 11, a.abbr);
    assert.equal(a.pKR != null, ['Arg', 'Asp', 'Cys', 'Glu', 'His', 'Lys', 'Tyr'].includes(a.abbr), a.abbr);
    if (a.pKR != null) assert.equal(a.side, ['Arg', 'His', 'Lys'].includes(a.abbr) ? 'base' : 'acid', a.abbr);
  }
});

test('Henderson-Hasselbalch: half deprotonated at pH = pKa, 10:1 one unit away, limits at the extremes', () => {
  close(L.fractionDeprotonated(4.25, 4.25), 0.5);
  close(L.fractionDeprotonated(4.25, 5.25), 10 / 11);
  close(L.fractionDeprotonated(4.25, 3.25), 1 / 11);
  assert.ok(L.fractionDeprotonated(4.25, -5) < 1e-8); assert.ok(L.fractionDeprotonated(4.25, 15) > 1 - 1e-8);
});

test('group charges: an acid is -1 when deprotonated, a base +1 when protonated; each is half way at its pKa', () => {
  close(L.groupCharge('acid', 3, 3), -0.5); close(L.groupCharge('base', 9, 9), 0.5);
  close(L.groupCharge('acid', 3, 14), -1, 1e-6); close(L.groupCharge('base', 9, 0), 1, 1e-6);
  close(L.groupCharge('acid', 3, 0), 0, 1e-2); close(L.groupCharge('base', 9, 14), 0, 1e-4);
});

test('glycine: +1 at very low pH, 0 at the pI = (pK1+pK2)/2, -1 at very high pH; -0.5 / +0.5 at the two pKa values only approximately (groups overlap)', () => {
  const g = aa('Gly');
  close(L.netCharge(g, -1), 1, 1e-3); close(L.netCharge(g, 15), -1, 1e-3);
  close(L.isoelectricPoint(g), (g.pK1 + g.pK2) / 2, 1e-7); close(L.netCharge(g, (g.pK1 + g.pK2) / 2), 0, 1e-12);
  // at pH = pK1 the carboxyl is half deprotonated and the amine is essentially fully protonated: charge ≈ +0.5
  close(L.netCharge(g, g.pK1), 0.5, 0.01);
});

test('extreme charges: acidic residues reach -2, basic residues +2 (Lys, Arg, His) at the ends of the scale; Asp at pH 7 is about -1', () => {
  close(L.netCharge(aa('Asp'), 15), -2, 1e-3); close(L.netCharge(aa('Asp'), -3), 1, 1e-3);
  close(L.netCharge(aa('Lys'), -3), 2, 1e-3); close(L.netCharge(aa('Lys'), 15), -1, 1e-3);
  close(L.netCharge(aa('Arg'), -3), 2, 1e-3);
  close(L.netCharge(aa('Asp'), 7), -1, 0.01);
  close(L.netCharge(aa('Lys'), 7), 1, 0.01);
  close(L.netCharge(aa('His'), 7), 0.253, 0.005); // imidazole (6.54) is 1/(1+10^0.46) = 26% protonated; the backbone adds +0.995 - 1.000
});

test('net charge is strictly decreasing in pH for every amino acid (so the pI is unique)', () => {
  for (const a of L.AMINO_ACIDS) {
    const c = L.chargeCurve(a, { from: 0, to: 14, step: 0.25 });
    for (let i = 1; i < c.length; i++) assert.ok(c[i].charge < c[i - 1].charge, `${a.abbr} at pH ${c[i].pH}`);
  }
});

test('pI by bisection equals the net-zero point and agrees with the textbook shortcut (average of the two flanking pKa) to within 0.06', () => {
  for (const a of L.AMINO_ACIDS) {
    const pI = L.isoelectricPoint(a);
    close(L.netCharge(a, pI), 0, 1e-8, a.abbr);
    close(pI, L.pIShortcut(a), 0.06, a.abbr);
  }
  assert.ok(L.isoelectricPoint(aa('Asp')) < 3.2); assert.ok(L.isoelectricPoint(aa('Arg')) > 10.5); assert.ok(L.isoelectricPoint(aa('Lys')) > 9.5);
  // Tyr: the side chain (9.84) ionizes after the amino group (9.21), so the pI uses pK1 and pK2, not the side chain
  close(L.isoelectricPoint(aa('Tyr')), (2.2 + 9.21) / 2, 0.06);
  // Cys: the thiol (8.55) ionizes before the amino group (10.7), so the pI uses pK1 and the side chain
  close(L.isoelectricPoint(aa('Cys')), (1.92 + 8.55) / 2, 0.02);
});

test('charge curve spans the requested range with the requested step', () => {
  const c = L.chargeCurve(aa('Ala'), { from: 0, to: 14, step: 0.5 });
  assert.equal(c.length, 29); assert.equal(c[0].pH, 0); assert.equal(c.at(-1).pH, 14);
});

const P = { Vmax: 100, Km: 10 };
test('Michaelis-Menten: v = Vmax/2 at [S] = Km, approaches Vmax, linear at low [S]', () => {
  close(L.rate(10, P), 50); close(L.rate(0, P), 0); assert.ok(L.rate(1e6, P) > 99.99 && L.rate(1e6, P) < 100);
  close(L.rate(0.1, P) / 0.1, 100 / 10, 0.1); // slope Vmax/Km at low [S]
  assert.throws(() => L.rate(-1, P), /\[S\]/); assert.throws(() => L.rate(1, { Vmax: 0, Km: 1 }), /Vmax/);
});

test('inhibition factors: α = 1 + [I]/Ki and α\' = 1 + [I]/Ki\' for each mechanism', () => {
  const f = type => L.inhibitionFactors({ type, I: 4, Ki: 2, KiPrime: 8 });
  assert.deepEqual(f('none'), { alpha: 1, alphaPrime: 1 });
  assert.deepEqual(f('competitive'), { alpha: 3, alphaPrime: 1 });
  assert.deepEqual(f('uncompetitive'), { alpha: 1, alphaPrime: 3 });
  assert.deepEqual(f('noncompetitive'), { alpha: 3, alphaPrime: 3 });
  assert.deepEqual(f('mixed'), { alpha: 3, alphaPrime: 1.5 });
  assert.deepEqual(L.inhibitionFactors({ type: 'competitive', I: 0, Ki: 2 }), { alpha: 1, alphaPrime: 1 });
  assert.throws(() => L.inhibitionFactors({ type: 'bogus' }), /unknown/); assert.throws(() => L.inhibitionFactors({ type: 'competitive', I: -1, Ki: 1 }), /\[I\]/);
  assert.throws(() => L.inhibitionFactors({ type: 'competitive', I: 1, Ki: 0 }), /Ki/);
});

test('apparent constants match the textbook rules for each type', () => {
  const a = type => L.apparent({ ...P, type, I: 6, Ki: 2, KiPrime: 3 }); // α = 4, α' = 3 (mixed), 4 (uncompetitive/noncompetitive uses Ki)
  const comp = a('competitive'); close(comp.Vmax_app, 100); close(comp.Km_app, 40);
  const unc = a('uncompetitive'); close(unc.Vmax_app, 25); close(unc.Km_app, 10 / 4); close(unc.Km_app / unc.Vmax_app, 10 / 100); // ratio Km/Vmax unchanged
  const non = a('noncompetitive'); close(non.Vmax_app, 25); close(non.Km_app, 10);
  const mix = a('mixed'); close(mix.Vmax_app, 100 / 3); close(mix.Km_app, 4 * 10 / 3);
  const none = L.apparent({ ...P, type: 'none' }); close(none.Vmax_app, 100); close(none.Km_app, 10);
});

test('the rate equation agrees with the apparent constants: v = Vmax_app [S] / (Km_app + [S]) for every type', () => {
  for (const type of L.INHIBITION_TYPES) for (const S of [0.5, 3, 10, 40, 250]) {
    const p = { ...P, type, I: 5, Ki: 2.5, KiPrime: 7 }, ap = L.apparent(p);
    close(L.rate(S, p), ap.Vmax_app * S / (ap.Km_app + S), 1e-9, `${type} S=${S}`);
  }
});

test('competitive inhibition is overcome by substrate; uncompetitive and noncompetitive are not', () => {
  const at = (type, S) => L.rate(S, { ...P, type, I: 10, Ki: 2 });
  assert.ok(at('competitive', 1e6) > 99.99);
  assert.ok(at('noncompetitive', 1e6) < 17); // Vmax/(1+5) = 16.67
  assert.ok(at('uncompetitive', 1e6) < 17);
  for (const t of ['competitive', 'uncompetitive', 'noncompetitive', 'mixed']) assert.ok(at(t, 10) < L.rate(10, P), t);
});

test('Lineweaver-Burk: slope = αKm/Vmax, y-intercept = α\'/Vmax, x-intercept = -α\'/(αKm); points lie on 1/v(1/[S])', () => {
  for (const type of L.INHIBITION_TYPES) {
    const p = { ...P, type, I: 6, Ki: 2, KiPrime: 3 }, { alpha, alphaPrime } = L.inhibitionFactors(p), lb = L.lineweaverBurk(p);
    close(lb.slope, alpha * 10 / 100); close(lb.yIntercept, alphaPrime / 100); close(lb.xIntercept, -alphaPrime / (alpha * 10));
    for (const S of [2, 5, 20, 80]) close(1 / L.rate(S, p), lb.slope / S + lb.yIntercept, 1e-12, `${type} ${S}`);
    close(lb.slope * lb.xIntercept + lb.yIntercept, 0, 1e-12);
  }
  const comp = L.lineweaverBurk({ ...P, type: 'competitive', I: 6, Ki: 2 }), none = L.lineweaverBurk({ ...P, type: 'none' });
  close(comp.yIntercept, none.yIntercept); assert.ok(comp.slope > none.slope);                       // same y-intercept, steeper
  const non = L.lineweaverBurk({ ...P, type: 'noncompetitive', I: 6, Ki: 2 }); close(non.xIntercept, none.xIntercept); // same x-intercept
  const unc = L.lineweaverBurk({ ...P, type: 'uncompetitive', I: 6, Ki: 2 }); close(unc.slope, none.slope);            // parallel
});

test('Lineweaver-Burk point generator returns the line it describes', () => {
  const r = L.lineweaverBurkPoints({ ...P, type: 'mixed', I: 3, Ki: 2, KiPrime: 6 }, { n: 10 });
  assert.equal(r.points.length, 11);
  for (const pt of r.points) close(pt.invV, r.slope * pt.invS + r.yIntercept, 1e-12);
  assert.equal(L.rateCurve(P, { n: 4, Smax: 40 }).map(p => p.S).join(), '0,10,20,30,40');
});

test('series circuit: Req = ΣR, one current, voltages divide in proportion to R, ΣP = V·I', () => {
  const c = L.circuit({ V: 12, R: [100, 200, 300], mode: 'series' });
  close(c.Req, 600); close(c.I, 0.02);
  for (const p of c.parts) close(p.I, 0.02);
  close(c.parts[0].V, 2); close(c.parts[1].V, 4); close(c.parts[2].V, 6); close(c.parts.reduce((a, p) => a + p.V, 0), 12);
  close(c.P, 0.24); close(c.powerSum, c.P, 1e-12); close(c.parts[2].P, 6 * 0.02);
});

test('parallel circuit: 1/Req = Σ1/R, same voltage across each, currents divide inversely to R and add up, ΣP = V·I', () => {
  const c = L.circuit({ V: 12, R: [100, 200, 300], mode: 'parallel' });
  close(c.Req, 1 / (1 / 100 + 1 / 200 + 1 / 300)); close(c.Req, 600 / 11);
  for (const p of c.parts) close(p.V, 12);
  close(c.parts[0].I, 0.12); close(c.parts[1].I, 0.06); close(c.parts[2].I, 0.04); close(c.parts.reduce((a, p) => a + p.I, 0), c.I, 1e-12);
  close(c.powerSum, c.P, 1e-12); close(c.P, 12 * 12 * 11 / 600, 1e-12);
  assert.ok(c.Req < Math.min(100, 200, 300));
});

test('circuit: one or two resistors work, equal parallel resistors halve, bad input is rejected', () => {
  close(L.circuit({ V: 10, R: [50], mode: 'series' }).I, 0.2);
  close(L.circuit({ V: 10, R: [60, 60], mode: 'parallel' }).Req, 30);
  close(L.circuit({ V: 0, R: [10, 10], mode: 'series' }).I, 0);
  assert.throws(() => L.circuit({ V: 5, R: [0, 5], mode: 'series' }), /R1/);
  assert.throws(() => L.circuit({ V: 5, R: [5, -1], mode: 'parallel' }), /R2/);
  assert.throws(() => L.circuit({ V: -5, R: [5], mode: 'series' }), /V/);
  assert.throws(() => L.circuit({ V: 5, R: [], mode: 'series' }), /resistors/);
  assert.throws(() => L.circuit({ V: 5, R: [1, 2, 3, 4], mode: 'series' }), /resistors/);
  assert.throws(() => L.circuit({ V: 5, R: [1], mode: 'mesh' }), /series or parallel/);
});
