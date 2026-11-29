import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveTwoPointLinearSystem,
  normalCdf,
  normalPdf,
  runBootstrapResampling,
  sigmoid,
  evaluateLogisticModel,
  computeClassificationMetrics,
  computeExactRoc,
  fitPolynomialRidge,
} from '../src/lib/math';

test('solveTwoPointLinearSystem resolve o exemplo exato dos apartamentos (40->90k, 100->150k)', () => {
  const res = solveTwoPointLinearSystem(40, 90000, 100, 150000);
  assert.ok(res !== null);
  assert.equal(res.weights[0], 50000);
  assert.equal(res.weights[1], 1000);
  assert.ok(Math.abs(res.inverse[0][0] - 5 / 3) < 1e-10);
  assert.ok(Math.abs(res.inverse[0][1] + 2 / 3) < 1e-10);
  assert.ok(Math.abs(res.inverse[1][0] + 1 / 60) < 1e-10);
  assert.ok(Math.abs(res.inverse[1][1] - 1 / 60) < 1e-10);
  assert.equal(solveTwoPointLinearSystem(40, 90000, 40, 150000), null);
});

test('normalCdf e normalPdf respeitam simetria e quantil 97.5% (~1.96)', () => {
  assert.ok(Math.abs(normalCdf(0, 0, 1) - 0.5) < 1e-6);
  assert.ok(Math.abs(normalCdf(1.96, 0, 1) - 0.975) < 2e-4);
  assert.ok(Math.abs(normalPdf(0, 0, 1) - 1 / Math.sqrt(2 * Math.PI)) < 1e-10);
});

test('runBootstrapResampling calcula média e erro padrão deterministicamente com RNG controlado', () => {
  const res = runBootstrapResampling([7, 10, 8, 8, 7], 20, 1.96, () => 0.4);
  // rng() = 0.4 -> floor(0.4 * 5) = 2 -> elemento índice 2 é 8
  assert.equal(res.meanOfMeans, 8);
  assert.equal(res.stdError, 0);
  assert.equal(res.ciLower, 8);
  assert.equal(res.ciUpper, 8);
});

test('sigmoid e evaluateLogisticModel convergem por Newton-Raphson em 5 passos', () => {
  assert.equal(sigmoid(0), 0.5);
  assert.ok(Math.abs(sigmoid(2) + sigmoid(-2) - 1) < 1e-12);

  const pts: Array<{ x: number; y: 0 | 1 }> = [
    { x: -2.0, y: 0 },
    { x: -1.2, y: 0 },
    { x: -0.2, y: 1 },
    { x: 0.3, y: 0 },
    { x: 1.2, y: 1 },
    { x: 2.0, y: 1 },
  ];

  let w0 = 0;
  let w1 = 0;
  for (let i = 0; i < 6; i++) {
    const ev = evaluateLogisticModel(pts, w0, w1);
    const [[h00, h01], [, h11]] = ev.hessian;
    const det = h00 * h11 - h01 * h01;
    w0 -= (h11 * ev.g0 - h01 * ev.g1) / det;
    w1 -= (h00 * ev.g1 - h01 * ev.g0) / det;
  }
  const finalEv = evaluateLogisticModel(pts, w0, w1);
  assert.ok(finalEv.gradNorm < 1e-5);
});

test('computeClassificationMetrics e computeExactRoc reproduzem o exemplo da página 20', () => {
  const samples = [
    { id: 1, yTrue: 0 as const, yProb: 0.1 },
    { id: 2, yTrue: 1 as const, yProb: 0.7 },
    { id: 3, yTrue: 0 as const, yProb: 0.8 },
    { id: 4, yTrue: 1 as const, yProb: 0.2 },
    { id: 5, yTrue: 0 as const, yProb: 0.3 },
    { id: 6, yTrue: 1 as const, yProb: 0.9 },
    { id: 7, yTrue: 0 as const, yProb: 0.6 },
  ];

  const m = computeClassificationMetrics(samples, 0.6);
  assert.equal(m.tp, 2);
  assert.equal(m.fn, 1);
  assert.equal(m.fp, 2);
  assert.equal(m.tn, 2);
  assert.ok(Math.abs(m.tpr - 2 / 3) < 1e-10);
  assert.ok(Math.abs(m.ppv - 0.5) < 1e-10);
  assert.ok(Math.abs(m.f1 - 4 / 7) < 1e-10);

  const roc = computeExactRoc(samples);
  assert.ok(roc.auc > 0.6 && roc.auc < 0.75);
});

test('fitPolynomialRidge evidencia overfitting sem L2 e redução do erro de validação com L2', () => {
  const train = [
    { x: -2.0, y: 2.2 },
    { x: -1.2, y: 0.4 },
    { x: -0.4, y: 1.3 },
    { x: 0.4, y: 0.8 },
    { x: 1.2, y: 2.7 },
    { x: 2.0, y: 3.1 },
  ];
  const val = [
    { x: -1.6, y: 1.4 },
    { x: -0.8, y: 0.7 },
    { x: 0.8, y: 1.8 },
    { x: 1.6, y: 2.7 },
  ];

  const overfit = fitPolynomialRidge(train, val, 5, 0);
  const regularized = fitPolynomialRidge(train, val, 5, 2.0);
  assert.ok(overfit.trainMse < 1e-6);
  assert.ok(overfit.valMse > 0.8);
  assert.ok(regularized.valMse < overfit.valMse * 0.2);
  assert.ok(regularized.weightNorm < overfit.weightNorm);
});
