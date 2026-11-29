export interface StepRecord {
  iteration: number;
  w0: number;
  w1: number;
  gradW0: number;
  gradW1: number;
  gradNorm: number;
  error: number;
  stepSizeW0: number;
  stepSizeW1: number;
}

export type ConvergenceStatus =
  | 'optimizing'
  | 'converged'
  | 'oscillating'
  | 'diverged';

export interface DataPoint {
  x: number;
  y: number;
  label?: string;
}

export interface StepHistory {
  iteration: number;
  w1: number;
  w0: number;
  gradW1: number;
  step: number;
  error: number;
  status: 'normal' | 'converged' | 'diverged';
}

export type NormalizationMode = 'raw' | 'minmax' | 'zscore';

export interface Linear2DStep {
  iteration: number;
  w0: number;
  w1: number;
  gradW0: number;
  gradW1: number;
  mse: number;
}

export interface BootstrapResult {
  samples: number[][];
  means: number[];
  meanOfMeans: number;
  stdError: number;
  ciLower: number;
  ciUpper: number;
}

export interface LogisticStepRecord {
  iteration: number;
  w0: number;
  w1: number;
  bce: number;
  gradNorm: number;
  probabilities: number[];
}

export interface ClassificationSample {
  id: number;
  yTrue: 0 | 1;
  yProb: number;
}

export interface ConfusionMatrix {
  tp: number;
  tn: number;
  fp: number;
  fn: number;
}

export interface ClassificationMetrics extends ConfusionMatrix {
  threshold: number;
  accuracy: number;
  tpr: number;
  ppv: number;
  tnr: number;
  fpr: number;
  f1: number;
}

export interface RocPoint {
  threshold: number;
  tpr: number;
  fpr: number;
  tnr: number;
  ppv: number;
}
