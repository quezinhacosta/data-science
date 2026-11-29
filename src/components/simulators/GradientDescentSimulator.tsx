'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Sliders,
  Sparkles,
  Scale,
} from 'lucide-react';
import { Callout } from '../ui/Callout';
import type { StepHistory, NormalizationMode, Linear2DStep } from '@/types';

export function GradientDescentSimulator() {
  const [simMode, setSimMode] = useState<'1d' | '2d'>('1d');

  // ==================== MODE 1D STATE ====================
  const dataPoints = useMemo(
    () => [
      { x: 1, y: 2, label: 'Apto 1 (10m², 20k)' },
      { x: 2, y: 3, label: 'Apto 2 (20m², 30k)' },
      { x: 3, y: 5, label: 'Apto 3 (30m², 50k)' },
    ],
    []
  );

  const fixedW0 = 1 / 3;

  const [learningRate, setLearningRate] = useState<number>(0.11);
  const [initialW1, setInitialW1] = useState<number>(0.2);
  const [currentW1, setCurrentW1] = useState<number>(0.2);
  const [iteration, setIteration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [history, setHistory] = useState<StepHistory[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<string>('optimal');

  const computeError = (w1: number): number => {
    const n = dataPoints.length;
    let sumSq = 0;
    for (const pt of dataPoints) {
      const pred = fixedW0 + w1 * pt.x;
      const err = pred - pt.y;
      sumSq += err * err;
    }
    return sumSq / n;
  };

  const computeGradW1 = (w1: number): number => {
    const n = dataPoints.length;
    let sumGrad = 0;
    for (const pt of dataPoints) {
      const pred = fixedW0 + w1 * pt.x;
      const err = pred - pt.y;
      sumGrad += pt.x * err;
    }
    return (2 / n) * sumGrad;
  };

  const resetSimulation = (w1Start: number = initialW1) => {
    setIsPlaying(false);
    setCurrentW1(w1Start);
    setIteration(0);
    const initialErr = computeError(w1Start);
    const initialGrad = computeGradW1(w1Start);
    setHistory([
      {
        iteration: 0,
        w1: Number(w1Start.toFixed(4)),
        w0: Number(fixedW0.toFixed(3)),
        gradW1: Number(initialGrad.toFixed(4)),
        step: 0,
        error: Number(initialErr.toFixed(4)),
        status: 'normal',
      },
    ]);
  };

  useEffect(() => {
    resetSimulation(initialW1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialW1]);

  const stepForward = () => {
    const grad = computeGradW1(currentW1);
    const step = -learningRate * grad;
    const nextW1 = currentW1 + step;
    const nextIter = iteration + 1;
    const nextErr = computeError(nextW1);

    let status: 'normal' | 'converged' | 'diverged' = 'normal';
    if (Math.abs(grad) < 0.001 || Math.abs(nextW1 - 1.5) < 0.002) {
      status = 'converged';
    } else if (Math.abs(nextW1) > 20 || isNaN(nextW1) || nextErr > 100) {
      status = 'diverged';
    }

    const newRecord: StepHistory = {
      iteration: nextIter,
      w1: Number(nextW1.toFixed(4)),
      w0: Number(fixedW0.toFixed(3)),
      gradW1: Number(grad.toFixed(4)),
      step: Number(step.toFixed(4)),
      error: Number(nextErr.toFixed(4)),
      status,
    };

    setCurrentW1(nextW1);
    setIteration(nextIter);
    setHistory((prev) => [...prev.slice(-30), newRecord]);

    if (status === 'converged' || status === 'diverged') {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlaying && simMode === '1d') {
      timer = setInterval(() => {
        stepForward();
      }, 500);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, simMode, currentW1, iteration, learningRate]);

  const applyPreset = (presetKey: string) => {
    setSelectedPreset(presetKey);
    const startW1 = 0.2;
    if (presetKey === 'slow') {
      setLearningRate(0.03);
    } else if (presetKey === 'optimal') {
      setLearningRate(0.11);
    } else if (presetKey === 'oscillating') {
      setLearningRate(0.19);
    } else if (presetKey === 'diverging') {
      setLearningRate(0.23);
    }
    setInitialW1(startW1);
    resetSimulation(startW1);
  };

  const currentGrad = computeGradW1(currentW1);
  const currentErr = computeError(currentW1);

  const svgWidth = 520;
  const svgHeight = 280;
  const padding = 40;
  const wMin = -0.1;
  const wMax = 3.1;
  const errMin = 0;
  const errMax = 8;

  const scaleX = (w: number) =>
    padding + ((w - wMin) / (wMax - wMin)) * (svgWidth - 2 * padding);
  const scaleY = (e: number) =>
    svgHeight - padding - ((e - errMin) / (errMax - errMin)) * (svgHeight - 2 * padding);

  const parabolaPoints = useMemo(() => {
    const pts = [];
    for (let w = wMin; w <= wMax; w += 0.05) {
      const e = computeError(w);
      pts.push(`${scaleX(w)},${scaleY(Math.min(e, errMax))}`);
    }
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tangentX1 = Math.max(wMin, currentW1 - 0.4);
  const tangentX2 = Math.min(wMax, currentW1 + 0.4);
  const tangentY1 = currentErr + currentGrad * (tangentX1 - currentW1);
  const tangentY2 = currentErr + currentGrad * (tangentX2 - currentW1);

  const isDiverged = Math.abs(currentW1) > 10 || currentErr > 50 || isNaN(currentW1);
  const isConverged = Math.abs(currentW1 - 1.5) < 0.01 && Math.abs(currentGrad) < 0.05;

  // ==================== MODE 2D + NORMALIZATION STATE ====================
  const rawDataset2D = useMemo(
    () => [
      { x: 4, y: 9.2 },
      { x: 6, y: 10.7 },
      { x: 8, y: 13.3 },
      { x: 10, y: 14.8 },
    ],
    []
  );

  const [normMode, setNormMode] = useState<NormalizationMode>('raw');
  const [lr2D, setLr2D] = useState<number>(0.017);
  const [l2Alpha, setL2Alpha] = useState<number>(0);
  const [path2D, setPath2D] = useState<Linear2DStep[]>([]);
  const [isPlaying2D, setIsPlaying2D] = useState<boolean>(false);
  const [diverged2D, setDiverged2D] = useState<boolean>(false);

  const transformed2D = useMemo(() => {
    const xs = rawDataset2D.map((d) => d.x);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const meanX = xs.reduce((a, b) => a + b, 0) / xs.length;
    const stdX = Math.sqrt(xs.reduce((a, b) => a + (b - meanX) ** 2, 0) / xs.length);

    return rawDataset2D.map((d) => {
      let xNorm = d.x;
      if (normMode === 'minmax') {
        xNorm = (d.x - minX) / (maxX - minX);
      } else if (normMode === 'zscore') {
        xNorm = (d.x - meanX) / stdX;
      }
      return { x: xNorm, y: d.y };
    });
  }, [rawDataset2D, normMode]);

  // Analytical optimum for current transformed dataset + L2 penalty on w1
  const opt2D = useMemo(() => {
    const n = transformed2D.length;
    const sumX = transformed2D.reduce((a, b) => a + b.x, 0);
    const sumY = transformed2D.reduce((a, b) => a + b.y, 0);
    const sumXX = transformed2D.reduce((a, b) => a + b.x * b.x, 0);
    const sumXY = transformed2D.reduce((a, b) => a + b.x * b.y, 0);
    // Solve (1/n)*X^T X w + [0, alpha*w1]^T = (1/n) X^T y
    const a11 = 1;
    const a12 = sumX / n;
    const a21 = sumX / n;
    const a22 = sumXX / n + l2Alpha;
    const b1 = sumY / n;
    const b2 = sumXY / n;
    const det = a11 * a22 - a12 * a21;
    const w0Star = (b1 * a22 - b2 * a12) / det;
    const w1Star = (a11 * b2 - a21 * b1) / det;

    // Condition number of 2x2 Hessian
    const tr = a11 + a22;
    const disc = Math.sqrt(Math.max(0, tr * tr - 4 * det));
    const eigMax = (tr + disc) / 2;
    const eigMin = Math.max(1e-6, (tr - disc) / 2);
    return { w0Star, w1Star, condNumber: eigMax / eigMin };
  }, [transformed2D, l2Alpha]);

  const computeMse2D = (w0: number, w1: number) => {
    const n = transformed2D.length;
    let sum = 0;
    for (const pt of transformed2D) {
      const err = w0 + w1 * pt.x - pt.y;
      sum += err * err;
    }
    return sum / n + l2Alpha * w1 * w1;
  };

  const computeGrads2D = (w0: number, w1: number) => {
    const n = transformed2D.length;
    let g0 = 0;
    let g1 = 0;
    for (const pt of transformed2D) {
      const err = w0 + w1 * pt.x - pt.y;
      g0 += err;
      g1 += err * pt.x;
    }
    return {
      gradW0: (2 / n) * g0,
      gradW1: (2 / n) * g1 + 2 * l2Alpha * w1,
    };
  };

  const reset2D = (modeOverride?: NormalizationMode) => {
    setIsPlaying2D(false);
    setDiverged2D(false);
    const activeMode = modeOverride ?? normMode;
    const initW0 = activeMode === 'zscore' ? 4.0 : 0.0;
    const initW1 = activeMode === 'raw' ? 2.6 : 0.0;
    const mse0 = computeMse2D(initW0, initW1);
    const grads0 = computeGrads2D(initW0, initW1);
    setPath2D([
      {
        iteration: 0,
        w0: initW0,
        w1: initW1,
        gradW0: grads0.gradW0,
        gradW1: grads0.gradW1,
        mse: mse0,
      },
    ]);
  };

  useEffect(() => {
    if (normMode === 'raw') setLr2D(0.017);
    if (normMode === 'minmax') setLr2D(0.35);
    if (normMode === 'zscore') setLr2D(0.45);
  }, [normMode]);

  useEffect(() => {
    reset2D();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transformed2D, l2Alpha]);

  const step2D = () => {
    const last = path2D[path2D.length - 1];
    if (!last) return;
    const { gradW0, gradW1 } = computeGrads2D(last.w0, last.w1);
    const nextW0 = last.w0 - lr2D * gradW0;
    const nextW1 = last.w1 - lr2D * gradW1;
    const nextMse = computeMse2D(nextW0, nextW1);

    if (!isFinite(nextW0) || !isFinite(nextW1) || Math.abs(nextW0) > 100 || Math.abs(nextW1) > 100) {
      setIsPlaying2D(false);
      setDiverged2D(true);
      return;
    }

    const nextStep: Linear2DStep = {
      iteration: last.iteration + 1,
      w0: nextW0,
      w1: nextW1,
      gradW0,
      gradW1,
      mse: nextMse,
    };

    setPath2D((prev) => [...prev.slice(-45), nextStep]);
    if (Math.hypot(gradW0, gradW1) < 0.02) {
      setIsPlaying2D(false);
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlaying2D && simMode === '2d') {
      timer = setInterval(step2D, 250);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying2D, simMode, path2D, lr2D]);

  const last2D = path2D[path2D.length - 1] ?? {
    iteration: 0,
    w0: 0,
    w1: 0,
    gradW0: 0,
    gradW1: 0,
    mse: 0,
  };

  // 2D Contour plot bounds centered nicely around optimum
  const cW0Min = opt2D.w0Star - 9;
  const cW0Max = opt2D.w0Star + 9;
  const cW1Min = opt2D.w1Star - 4.5;
  const cW1Max = opt2D.w1Star + 4.5;
  const cW = 460;
  const cH = 300;
  const cPad = 36;
  const mapW0 = (w0: number) =>
    cPad + ((w0 - cW0Min) / (cW0Max - cW0Min)) * (cW - 2 * cPad);
  const mapW1 = (w1: number) =>
    cH - cPad - ((w1 - cW1Min) / (cW1Max - cW1Min)) * (cH - 2 * cPad);

  // Sample contour grid cells for smooth visual heatmap/level intuition
  const contourEllipses = useMemo(() => {
    const minMse = computeMse2D(opt2D.w0Star, opt2D.w1Star);
    const levels = [minMse + 1.5, minMse + 6, minMse + 16, minMse + 35, minMse + 70];
    return levels.map((targetLevel) => {
      const pts: string[] = [];
      for (let deg = 0; deg <= 360; deg += 10) {
        const rad = (deg * Math.PI) / 180;
        const dw0 = Math.cos(rad);
        const dw1 = Math.sin(rad);
        // Binary search radius r where MSE(opt + r*dir) = targetLevel
        let lo = 0;
        let hi = 25;
        for (let k = 0; k < 18; k++) {
          const mid = (lo + hi) / 2;
          const val = computeMse2D(opt2D.w0Star + mid * dw0, opt2D.w1Star + mid * dw1);
          if (val < targetLevel) lo = mid;
          else hi = mid;
        }
        const r = (lo + hi) / 2;
        pts.push(`${mapW0(opt2D.w0Star + r * dw0)},${mapW1(opt2D.w1Star + r * dw1)}`);
      }
      return pts.join(' ');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transformed2D, l2Alpha, opt2D]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-2xl">
      {/* Header + Mode Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-400 border border-blue-500/30">
              Módulo 2 • Laboratório Interativo
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Didática Prática
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <TrendingDown className="w-6 h-6 text-blue-400" />
            {simMode === '1d'
              ? 'Simulador de Gradiente Descendente (MSE 1D)'
              : 'Curvas de Nível 2D (w₀, w₁) & Efeito da Normalização'}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {simMode === '1d'
              ? 'Observe o peso w₁ descendo a curva parabólica em busca do mínimo analítico w₁* = 1.50.'
              : 'Compare a tigela alongada (sem normalizar) com os contornos circulares (Z-Score) e regularização L2.'}
          </p>
        </div>

        <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 self-start">
          <button
            onClick={() => {
              setIsPlaying(false);
              setIsPlaying2D(false);
              setSimMode('1d');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              simMode === '1d' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Modo 1D (Parábola)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setIsPlaying2D(false);
              setSimMode('2d');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              simMode === '2d' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Modo 2D + Normalização
          </button>
        </div>
      </div>

      {simMode === '1d' ? (
        <>
          {/* Status Badge */}
          <div className="mt-4 flex justify-end">
            {isDiverged ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/20 border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-300 animate-pulse">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Divergência / Explosão Numérica!
              </span>
            ) : isConverged ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Convergência Atingida! (Mínimo Global)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/20 border border-blue-500/40 px-3 py-1.5 text-xs font-semibold text-blue-300">
                <Zap className="w-4 h-4 text-blue-400" />
                Otimizando... (Iteração {iteration})
              </span>
            )}
          </div>

          {/* Preset Scenarios */}
          <div className="mt-4">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-400" />
              Cenários Práticos de Aprendizado:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
              <button
                onClick={() => applyPreset('slow')}
                className={`rounded-lg p-2.5 text-xs font-medium text-left transition border ${
                  selectedPreset === 'slow'
                    ? 'bg-blue-600/30 border-blue-500 text-blue-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-white">1. Passo Lento (η = 0.03)</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Muitos passos, sem risco</div>
              </button>

              <button
                onClick={() => applyPreset('optimal')}
                className={`rounded-lg p-2.5 text-xs font-medium text-left transition border ${
                  selectedPreset === 'optimal'
                    ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-emerald-300">2. Passo Ideal (η = 0.11)</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Convergência em ~6 passos</div>
              </button>

              <button
                onClick={() => applyPreset('oscillating')}
                className={`rounded-lg p-2.5 text-xs font-medium text-left transition border ${
                  selectedPreset === 'oscillating'
                    ? 'bg-amber-600/30 border-amber-500 text-amber-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-amber-300">3. Ziguezague (η = 0.19)</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Oscila de um lado ao outro</div>
              </button>

              <button
                onClick={() => applyPreset('diverging')}
                className={`rounded-lg p-2.5 text-xs font-medium text-left transition border ${
                  selectedPreset === 'diverging'
                    ? 'bg-rose-600/30 border-rose-500 text-rose-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-rose-300">4. Divergência (η = 0.23)</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Passos explodem pro infinito</div>
              </button>
            </div>
          </div>

          {/* Controls & Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-300">Taxa de Aprendizado (λ / η):</span>
                <span className="font-mono text-blue-400 text-sm font-bold">{learningRate.toFixed(3)}</span>
              </div>
              <input
                type="range"
                aria-label="Taxa de aprendizado no modo 1D"
                min="0.01"
                max="0.25"
                step="0.01"
                value={learningRate}
                onChange={(e) => {
                  setLearningRate(parseFloat(e.target.value));
                  setSelectedPreset('custom');
                }}
                className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>0.01 (Ultraconservador)</span>
                <span>0.11 (Ideal)</span>
                <span>0.25 (Explosivo)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-300">Posição Inicial do Peso w₁:</span>
                <span className="font-mono text-emerald-400 text-sm font-bold">{initialW1.toFixed(2)}</span>
              </div>
              <input
                type="range"
                aria-label="Posição inicial do peso w1"
                min="-0.1"
                max="3.0"
                step="0.1"
                value={initialW1}
                disabled={iteration > 0}
                onChange={(e) => setInitialW1(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer disabled:opacity-40"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>-0.10 (À esquerda)</span>
                <span>1.50 (No alvo ótimo)</span>
                <span>3.00 (À direita)</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <button
              onClick={stepForward}
              disabled={isConverged || isDiverged}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <StepForward className="w-4 h-4" />
              Avançar 1 Passo
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={isConverged || isDiverged}
              className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700"
            >
              {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              {isPlaying ? 'Pausar Simulação' : 'Execução Contínua'}
            </button>

            <button
              onClick={() => resetSimulation()}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition border border-slate-800 ml-auto"
            >
              <RotateCcw className="w-4 h-4" />
              Resetar
            </button>
          </div>

          {/* Visual Graphs Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
            {/* Parabola Cost Function SVG */}
            <div className="lg:col-span-7 bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Superfície de Erro MSE: E(w₁)
                </h3>
                <span className="text-[11px] text-slate-400">
                  Mínimo Global em <span className="font-mono text-emerald-400 font-bold">w₁ = 1.50</span>
                </span>
              </div>

              <div className="relative w-full overflow-hidden flex items-center justify-center">
                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} role="img" aria-label="Curva parabólica do custo MSE E(w1)" className="w-full h-auto max-h-[300px]">
                  <defs>
                    <marker id="arrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6 Z" fill="#ef4444" />
                    </marker>
                    <clipPath id="gd-1d-clip">
                      <rect x={padding} y={padding} width={svgWidth - 2 * padding} height={svgHeight - 2 * padding} />
                    </clipPath>
                  </defs>
                  <line x1={padding} y1={svgHeight - padding} x2={svgWidth - padding} y2={svgHeight - padding} stroke="#334155" strokeWidth="1.5" />
                  <line x1={padding} y1={padding} x2={padding} y2={svgHeight - padding} stroke="#334155" strokeWidth="1.5" />
                  <text x={svgWidth - padding} y={svgHeight - padding + 22} fill="#94a3b8" fontSize="11" textAnchor="end" fontFamily="monospace">
                    Peso w₁ (Inclinação da Área) →
                  </text>
                  <text x={padding} y={padding - 15} fill="#94a3b8" fontSize="11" textAnchor="start" fontFamily="monospace">
                    ↑ Custo E(w₁) [MSE]
                  </text>
                  <line x1={scaleX(1.5)} y1={padding} x2={scaleX(1.5)} y2={svgHeight - padding} stroke="#10b981" strokeDasharray="4 4" strokeWidth="1.5" opacity="0.6" />
                  <text x={scaleX(1.5)} y={padding + 10} fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace">
                    w₁* = 1.50
                  </text>

                  <g clipPath="url(#gd-1d-clip)">
                    <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points={parabolaPoints} />

                    {history.map((step, idx) => {
                      if (idx === history.length - 1) return null;
                      return (
                        <circle
                          key={idx}
                          cx={scaleX(step.w1)}
                          cy={scaleY(Math.min(step.error, errMax))}
                          r="3.5"
                          fill="#64748b"
                          opacity="0.6"
                        />
                      );
                    })}

                    {!isDiverged && (
                      <line
                        x1={scaleX(tangentX1)}
                        y1={scaleY(Math.min(tangentY1, errMax))}
                        x2={scaleX(tangentX2)}
                        y2={scaleY(Math.min(tangentY2, errMax))}
                        stroke="#f59e0b"
                        strokeWidth="2"
                        strokeDasharray="3 3"
                      />
                    )}

                    {!isDiverged && (
                      <g>
                        <circle
                          cx={scaleX(currentW1)}
                          cy={scaleY(Math.min(currentErr, errMax))}
                          r="8"
                          fill="#ef4444"
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <line
                          x1={scaleX(currentW1)}
                          y1={scaleY(Math.min(currentErr, errMax))}
                          x2={scaleX(currentW1 - learningRate * currentGrad)}
                          y2={scaleY(Math.min(currentErr, errMax))}
                          stroke="#ef4444"
                          strokeWidth="2"
                          markerEnd="url(#arrow)"
                        />
                      </g>
                    )}
                  </g>
                </svg>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800 pt-2 mt-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" /> Curva E(w₁)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-amber-400 inline-block" /> Reta Tangente
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Ponto Atual
                </span>
              </div>
            </div>

            {/* Real-Time Fitted Regression Line Plot */}
            <div className="lg:col-span-5 bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Ajuste da Reta aos Apartamentos
                </h3>
                <span className="text-[11px] font-mono text-blue-300">
                  ŷ = {currentW1.toFixed(2)}x + {fixedW0.toFixed(2)}
                </span>
              </div>

              <div className="relative w-full h-[220px] bg-slate-950/70 rounded-lg border border-slate-800/80 p-3 flex items-center justify-center">
                <svg viewBox="0 0 300 200" role="img" aria-label="Ajuste da reta linear aos pontos de apartamentos" className="w-full h-full">
                  <line x1="30" y1="170" x2="280" y2="170" stroke="#334155" strokeWidth="1" />
                  <line x1="30" y1="20" x2="30" y2="170" stroke="#334155" strokeWidth="1" />
                  <text x="280" y="185" fill="#64748b" fontSize="9" textAnchor="end">Área (x)</text>
                  <text x="30" y="14" fill="#64748b" fontSize="9">Preço (y)</text>

                  {dataPoints.map((pt, i) => {
                    const cx = 30 + (pt.x / 4) * 240;
                    const cy = 170 - (pt.y / 6) * 140;
                    return (
                      <g key={i}>
                        <circle cx={cx} cy={cy} r="5" fill="#10b981" />
                        <text x={cx + 8} y={cy - 2} fill="#94a3b8" fontSize="9">
                          ({pt.x}, {pt.y})
                        </text>
                      </g>
                    );
                  })}

                  {!isDiverged && (() => {
                    const xStart = 0.5;
                    const xEnd = 3.8;
                    const yStart = fixedW0 + currentW1 * xStart;
                    const yEnd = fixedW0 + currentW1 * xEnd;
                    return (
                      <line
                        x1={30 + (xStart / 4) * 240}
                        y1={170 - (yStart / 6) * 140}
                        x2={30 + (xEnd / 4) * 240}
                        y2={170 - (yEnd / 6) * 140}
                        stroke="#3b82f6"
                        strokeWidth="2.5"
                      />
                    );
                  })()}
                </svg>
              </div>

              <div className="text-[11px] text-slate-400 mt-2 space-y-1">
                <p>• Pontos verdes: Amostras reais de imóveis da base.</p>
                <p>• Linha azul: Reta prevista pelo modelo linear no passo atual.</p>
              </div>
            </div>
          </div>

          {/* Telemetry Dashboard Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Iteração (t)</span>
              <span className="font-mono text-xl font-bold text-white mt-1 block">#{iteration}</span>
            </div>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Peso Atual w₁</span>
              <span className="font-mono text-xl font-bold text-blue-400 mt-1 block">
                {isDiverged ? '∞' : currentW1.toFixed(4)}
              </span>
            </div>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Gradiente dE/dw₁</span>
              <span className="font-mono text-xl font-bold text-amber-400 mt-1 block">
                {isDiverged ? 'NaN' : currentGrad.toFixed(4)}
              </span>
            </div>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Passo Δw₁</span>
              <span className="font-mono text-xl font-bold text-purple-400 mt-1 block">
                {isDiverged ? 'NaN' : (-learningRate * currentGrad).toFixed(4)}
              </span>
            </div>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 col-span-2 md:col-span-1">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Custo MSE E(w)</span>
              <span className="font-mono text-xl font-bold text-emerald-400 mt-1 block">
                {isDiverged ? 'EXP' : currentErr.toFixed(4)}
              </span>
            </div>
          </div>

          {/* History Table */}
          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Histórico das Últimas Iterações [ Iteração | w₀ | w₁ | dE/dw₁ | Passo | Erro MSE ]
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 max-h-56">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 uppercase text-[10px] text-slate-400 font-semibold sticky top-0 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-2.5">Passo (t)</th>
                    <th className="px-4 py-2.5">w₀</th>
                    <th className="px-4 py-2.5">w₁</th>
                    <th className="px-4 py-2.5">Gradiente ∇E</th>
                    <th className="px-4 py-2.5">Ajuste Δw₁</th>
                    <th className="px-4 py-2.5">Erro MSE</th>
                    <th className="px-4 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {history
                    .slice()
                    .reverse()
                    .map((row) => (
                      <tr key={row.iteration} className="hover:bg-slate-800/40 transition">
                        <td className="px-4 py-2 font-bold text-slate-400">#{row.iteration}</td>
                        <td className="px-4 py-2 text-slate-400">{row.w0}</td>
                        <td className="px-4 py-2 text-blue-300 font-bold">{row.w1}</td>
                        <td className="px-4 py-2 text-amber-300">{row.gradW1}</td>
                        <td className="px-4 py-2 text-purple-300">{row.step}</td>
                        <td className="px-4 py-2 text-emerald-300">{row.error}</td>
                        <td className="px-4 py-2">
                          {row.status === 'converged' ? (
                            <span className="text-emerald-400 font-sans font-semibold text-[11px]">✓ Convergido</span>
                          ) : row.status === 'diverged' ? (
                            <span className="text-rose-400 font-sans font-semibold text-[11px]">✗ Divergiu</span>
                          ) : (
                            <span className="text-slate-500 font-sans text-[11px]">Iterando</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* ==================== MODE 2D + NORMALIZATION ==================== */
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              onClick={() => setNormMode('raw')}
              className={`rounded-xl p-3 text-left border transition ${
                normMode === 'raw'
                  ? 'bg-rose-600/20 border-rose-500 text-rose-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-rose-400" />
                1. Sem Normalização (Raw)
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                x ∈ [4, 10] — tigela alongada, cond. ≈ {opt2D.condNumber.toFixed(0)} (ziguezague)
              </div>
            </button>

            <button
              onClick={() => setNormMode('minmax')}
              className={`rounded-xl p-3 text-left border transition ${
                normMode === 'minmax'
                  ? 'bg-amber-600/20 border-amber-500 text-amber-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-bold text-white">2. Normalização Min-Max</div>
              <div className="text-[11px] text-slate-400 mt-1">
                x&apos; ∈ [0, 1] — curvatura equilibrada, convergência suave
              </div>
            </button>

            <button
              onClick={() => setNormMode('zscore')}
              className={`rounded-xl p-3 text-left border transition ${
                normMode === 'zscore'
                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-bold text-white">3. Padronização Z-Score</div>
              <div className="text-[11px] text-slate-400 mt-1">
                μ = 0, σ = 1 — contornos circulares (cond. = 1.00!)
              </div>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300">Taxa de Aprendizado (λ):</span>
                <span className="font-mono text-blue-400">{lr2D.toFixed(3)}</span>
              </div>
              <input
                type="range"
                aria-label="Taxa de aprendizado no modo 2D"
                min={normMode === 'raw' ? 0.001 : 0.02}
                max={normMode === 'raw' ? 0.025 : 0.6}
                step={normMode === 'raw' ? 0.001 : 0.01}
                value={lr2D}
                onChange={(e) => setLr2D(parseFloat(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300">Penalidade L2 / Ridge (α em Ω(w) = αw₁²):</span>
                <span className="font-mono text-cyan-400">{l2Alpha.toFixed(2)}</span>
              </div>
              <input
                type="range"
                aria-label="Penalidade L2 Ridge"
                min="0"
                max="2"
                step="0.1"
                value={l2Alpha}
                onChange={(e) => setL2Alpha(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={step2D}
              disabled={diverged2D}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-40 transition"
            >
              <StepForward className="w-4 h-4" />
              Avançar 1 Passo 2D
            </button>
            <button
              onClick={() => setIsPlaying2D(!isPlaying2D)}
              disabled={diverged2D}
              className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 border border-slate-700 hover:bg-slate-700 disabled:opacity-40 transition"
            >
              {isPlaying2D ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              {isPlaying2D ? 'Pausar' : 'Execução Contínua'}
            </button>
            {diverged2D && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/20 border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-300">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                Divergiu! Reduza λ ou normalize os dados.
              </span>
            )}
            <button
              onClick={() => reset2D()}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-400 border border-slate-800 hover:text-white ml-auto"
            >
              <RotateCcw className="w-4 h-4" />
              Resetar Trajetória
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-slate-900/90 rounded-xl p-4 border border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span className="font-semibold uppercase tracking-wider">
                  Curvas de Nível no Espaço de Pesos (w₀, w₁)
                </span>
                <span className="font-mono text-emerald-400">
                  Alvo: ({opt2D.w0Star.toFixed(2)}, {opt2D.w1Star.toFixed(2)}) • Cond = {opt2D.condNumber.toFixed(2)}
                </span>
              </div>
              <svg viewBox={`0 0 ${cW} ${cH}`} role="img" aria-label="Curvas de nível 2D da função de custo MSE" className="w-full h-auto bg-slate-950/70 rounded-lg border border-slate-800">
                <defs>
                  <clipPath id="gd-2d-clip">
                    <rect x={cPad} y={cPad} width={cW - 2 * cPad} height={cH - 2 * cPad} />
                  </clipPath>
                </defs>
                <line x1={cPad} y1={cH - cPad} x2={cW - cPad} y2={cH - cPad} stroke="#334155" strokeWidth="1" />
                <line x1={cPad} y1={cPad} x2={cPad} y2={cH - cPad} stroke="#334155" strokeWidth="1" />
                <text x={cW - cPad} y={cH - 10} fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">
                  w₀ (Intercepto) →
                </text>
                <text x={cPad} y={20} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  ↑ w₁ (Inclinação)
                </text>

                <g clipPath="url(#gd-2d-clip)">
                  {/* Contour rings */}
                  {contourEllipses.map((pts, i) => (
                    <polygon
                      key={i}
                      points={pts}
                      fill="none"
                      stroke="#1d4ed8"
                      strokeWidth="1.2"
                      opacity={0.85 - i * 0.14}
                    />
                  ))}

                  {/* Optimal target */}
                  <circle
                    cx={mapW0(opt2D.w0Star)}
                    cy={mapW1(opt2D.w1Star)}
                    r="5"
                    fill="#10b981"
                  />

                  {/* GD Trajectory */}
                  {path2D.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      points={path2D.map((p) => `${mapW0(p.w0)},${mapW1(p.w1)}`).join(' ')}
                    />
                  )}
                  {path2D.map((p, idx) => (
                    <circle
                      key={idx}
                      cx={mapW0(p.w0)}
                      cy={mapW1(p.w1)}
                      r={idx === path2D.length - 1 ? 5.5 : 2.5}
                      fill={idx === path2D.length - 1 ? '#ef4444' : '#fbbf24'}
                    />
                  ))}
                </g>
              </svg>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs space-y-2">
                <div className="font-semibold text-white">Telemetria 2D (Passo #{last2D.iteration})</div>
                <div className="font-mono space-y-1 text-slate-300">
                  <div>w₀ atual: <span className="text-blue-300">{last2D.w0.toFixed(4)}</span></div>
                  <div>w₁ atual: <span className="text-blue-300">{last2D.w1.toFixed(4)}</span></div>
                  <div>∇w₀: <span className="text-amber-300">{last2D.gradW0.toFixed(4)}</span></div>
                  <div>∇w₁: <span className="text-amber-300">{last2D.gradW1.toFixed(4)}</span></div>
                  <div>Custo Total: <span className="text-emerald-400">{last2D.mse.toFixed(4)}</span></div>
                </div>
              </div>

              <Callout type="intuition" title="💡 O que observar">
                No modo <strong>Raw</strong>, o vale é estreito e alongado (número de condição alto), fazendo
                o gradiente oscilar nas paredes antes de avançar em w₀. No modo <strong>Z-Score</strong>, os
                contornos viram círculos perfeitos e o passo aponta direto ao mínimo!
              </Callout>
            </div>
          </div>
        </div>
      )}

      {/* Didactic Callouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Callout type="intuition" title="💡 Intuição Visual">
          Pense no Gradiente Descendente como um alpinista vendado descendo uma montanha à noite: ele sente a inclinação
          do solo com os pés (o gradiente <code className="text-amber-300">∇E</code>) e dá um passo na direção de maior
          descida multiplicada pelo tamanho da passada (<code className="text-blue-300">λ / η</code>).
        </Callout>

        <Callout type="trap" title="⚠️ Pegadinha Comum">
          Aumentar a taxa de aprendizado não faz o modelo &quot;aprender mais rápido&quot; indefinidamente. Se o passo
          for maior que a curvatura da tigela, o modelo salta o mínimo e é arremessado para o infinito (divergência).
        </Callout>

        <Callout type="experiment" title="🧪 Experimente Agora">
          No Modo 1D, teste <strong>Divergência (η = 0.23)</strong>. Depois alterne para o{' '}
          <strong>Modo 2D + Normalização</strong> e compare o caminho em <em>Raw</em> vs. <em>Z-Score</em>!
        </Callout>
      </div>
    </div>
  );
}
