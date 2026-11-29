import type {
  BootstrapResult,
  ClassificationMetrics,
  ClassificationSample,
} from '../types';

/** Aproximação numérica de erf(x) (Abramowitz & Stegun) para CDF Normal. */
export function erfApprox(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1.0 / (1.0 + p * ax);
  const y =
    1.0 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

/** CDF da Distribuição Normal N(mu, sigma^2). */
export function normalCdf(x: number, mu: number, sigma: number): number {
  return 0.5 * (1 + erfApprox((x - mu) / (sigma * Math.SQRT2)));
}

/** PDF da Distribuição Normal N(mu, sigma^2). */
export function normalPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return (1 / (Math.sqrt(2 * Math.PI) * sigma)) * Math.exp(-0.5 * z * z);
}

/** Executa B reamostragens Bootstrap com reposição e calcula IC normal empírico. */
export function runBootstrapResampling(
  baseSample: number[],
  numB: number,
  zCrit = 1.96,
  rng: () => number = Math.random
): BootstrapResult {
  const n = baseSample.length;
  const samples: number[][] = [];
  const means: number[] = [];

  for (let b = 0; b < numB; b++) {
    const draw: number[] = [];
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const val = baseSample[Math.floor(rng() * n)];
      draw.push(val);
      sum += val;
    }
    if (b < 5) samples.push(draw);
    means.push(sum / n);
  }

  const meanOfMeans = means.reduce((a, b) => a + b, 0) / numB;
  const variance =
    means.reduce((a, m) => a + (m - meanOfMeans) ** 2, 0) / numB;
  const stdError = Math.sqrt(variance);

  return {
    samples,
    means,
    meanOfMeans,
    stdError,
    ciLower: meanOfMeans - zCrit * stdError,
    ciUpper: meanOfMeans + zCrit * stdError,
  };
}

/** Função sigmoide numericamente estável em (0, 1). */
export function sigmoid(z: number): number {
  if (z > 30) return 1 - 1e-12;
  if (z < -30) return 1e-12;
  return 1 / (1 + Math.exp(-z));
}

/** Avalia Binary Cross-Entropy, Gradiente e Hessiana 2x2 para regressão logística 1D + viés. */
export function evaluateLogisticModel(
  data: ReadonlyArray<{ x: number; y: 0 | 1 }>,
  w0: number,
  w1: number
) {
  let bce = 0;
  let g0 = 0;
  let g1 = 0;
  let h00 = 0;
  let h01 = 0;
  let h11 = 0;
  const probabilities: number[] = [];

  for (const pt of data) {
    const z = w0 + w1 * pt.x;
    const p = sigmoid(z);
    probabilities.push(p);
    bce += Math.log1p(Math.exp(Math.min(z, 30))) - pt.y * z;
    const err = p - pt.y;
    g0 += err;
    g1 += pt.x * err;
    const r = p * (1 - p);
    h00 += r;
    h01 += r * pt.x;
    h11 += r * pt.x * pt.x;
  }

  return {
    bce,
    g0,
    g1,
    gradNorm: Math.hypot(g0, g1),
    hessian: [
      [h00, h01],
      [h01, h11],
    ] as [[number, number], [number, number]],
    probabilities,
  };
}

/** Calcula matriz de confusão e métricas para um limiar de corte L. */
export function computeClassificationMetrics(
  samples: ClassificationSample[],
  threshold: number
): ClassificationMetrics {
  let tp = 0;
  let tn = 0;
  let fp = 0;
  let fn = 0;

  for (const s of samples) {
    const pred = s.yProb >= threshold ? 1 : 0;
    if (s.yTrue === 1 && pred === 1) tp++;
    else if (s.yTrue === 0 && pred === 0) tn++;
    else if (s.yTrue === 0 && pred === 1) fp++;
    else fn++;
  }

  const total = tp + tn + fp + fn;
  const accuracy = total > 0 ? (tp + tn) / total : 0;
  const tpr = tp + fn > 0 ? tp / (tp + fn) : 0;
  const ppv = tp + fp > 0 ? tp / (tp + fp) : 0;
  const tnr = tn + fp > 0 ? tn / (tn + fp) : 0;
  const fpr = 1 - tnr;
  const f1 = tpr + ppv > 0 ? (2 * tpr * ppv) / (tpr + ppv) : 0;

  return { threshold, tp, tn, fp, fn, accuracy, tpr, ppv, tnr, fpr, f1 };
}

/** Calcula pontos exatos da curva ROC/PR e área sob a curva ROC (regra dos trapézios). */
export function computeExactRoc(samples: ClassificationSample[]) {
  const uniq = Array.from(new Set(samples.map((s) => s.yProb))).sort(
    (a, b) => b - a
  );
  const thresholds = [1.01, ...uniq, 0.0];
  const pts = thresholds.map((th) => {
    const m = computeClassificationMetrics(samples, th);
    return { fpr: m.fpr, tpr: m.tpr, tnr: m.tnr, ppv: m.ppv };
  });

  let auc = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i].fpr - pts[i - 1].fpr;
    const avgY = (pts[i].tpr + pts[i - 1].tpr) / 2;
    auc += dx * avgY;
  }

  return { pts, auc };
}

/** Resolve o sistema linear 2x2 de dois pontos (1, x1) e (1, x2) retornando X^-1 e w. */
export function solveTwoPointLinearSystem(
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  const d = x2 - x1;
  if (Math.abs(d) < 1e-6) {
    return null;
  }
  const w1 = (y2 - y1) / d;
  const w0 = y1 - x1 * w1;
  return {
    inverse: [
      [1 + x1 / d, -x1 / d],
      [-1 / d, 1 / d],
    ] as [[number, number], [number, number]],
    weights: [w0, w1] as [number, number],
  };
}

/** Ajusta regressão polinomial com penalidade L2 (Ridge) sobre pesos w1..wd. */
export function fitPolynomialRidge(
  trainPts: ReadonlyArray<{ x: number; y: number }>,
  valPts: ReadonlyArray<{ x: number; y: number }>,
  degree: number,
  alpha: number
) {
  const m = degree + 1;
  const A: number[][] = Array.from({ length: m }, () => new Array(m).fill(0));
  const b: number[] = new Array(m).fill(0);

  for (const pt of trainPts) {
    const phi = Array.from({ length: m }, (_, k) => pt.x ** k);
    for (let i = 0; i < m; i++) {
      b[i] += phi[i] * pt.y;
      for (let j = 0; j < m; j++) {
        A[i][j] += phi[i] * phi[j];
      }
    }
  }

  for (let i = 1; i < m; i++) {
    A[i][i] += alpha;
  }

  const aug = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < m; col++) {
    let pivot = col;
    for (let r = col + 1; r < m; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[pivot][col])) pivot = r;
    }
    [aug[col], aug[pivot]] = [aug[pivot], aug[col]];
    const diag = aug[col][col] || 1e-12;
    for (let r = 0; r < m; r++) {
      if (r === col) continue;
      const factor = aug[r][col] / diag;
      for (let c = col; c <= m; c++) {
        aug[r][c] -= factor * aug[col][c];
      }
    }
  }

  const weights = aug.map((row, i) => row[m] / (row[i] || 1e-12));
  const predict = (x: number) =>
    weights.reduce((acc, w, k) => acc + w * x ** k, 0);
  const mse = (pts: ReadonlyArray<{ x: number; y: number }>) =>
    pts.reduce((acc, pt) => acc + (predict(pt.x) - pt.y) ** 2, 0) / pts.length;

  const weightNormSq = weights.slice(1).reduce((acc, w) => acc + w * w, 0);
  return {
    weights,
    predict,
    trainMse: mse(trainPts),
    valMse: mse(valPts),
    penalty: alpha * weightNormSq,
    weightNorm: Math.sqrt(weightNormSq),
  };
}
