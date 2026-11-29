'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  GitCommit,
  Zap,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import type { LogisticStepRecord } from '@/types';
import { sigmoid, evaluateLogisticModel } from '@/lib/math';

const SAMPLE_DATA = [
  { x: -2.0, y: 0 as const, label: 'Paciente A (Colesterol baixo)' },
  { x: -1.2, y: 0 as const, label: 'Paciente B' },
  { x: -0.2, y: 1 as const, label: 'Paciente C (Caso limítrofe)' },
  { x: 0.3, y: 0 as const, label: 'Paciente D (Caso limítrofe)' },
  { x: 1.2, y: 1 as const, label: 'Paciente E' },
  { x: 2.0, y: 1 as const, label: 'Paciente F (Colesterol alto)' },
];

const evaluateModel = (w0: number, w1: number) =>
  evaluateLogisticModel(SAMPLE_DATA, w0, w1);

export function LogisticNewtonSimulator() {
  const [method, setMethod] = useState<'newton' | 'gd'>('newton');
  const [stepLambda, setStepLambda] = useState<number>(1.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [history, setHistory] = useState<LogisticStepRecord[]>(() => {
    const ev = evaluateModel(0, 0);
    return [
      {
        iteration: 0,
        w0: 0,
        w1: 0,
        bce: ev.bce,
        gradNorm: ev.gradNorm,
        probabilities: ev.probabilities,
      },
    ];
  });

  const current = history[history.length - 1];
  const currentEval = useMemo(
    () => evaluateModel(current.w0, current.w1),
    [current.w0, current.w1]
  );

  const reset = (newMethod?: 'newton' | 'gd') => {
    setIsPlaying(false);
    const active = newMethod ?? method;
    setStepLambda(active === 'newton' ? 1.0 : 0.45);
    const ev = evaluateModel(0, 0);
    setHistory([
      {
        iteration: 0,
        w0: 0,
        w1: 0,
        bce: ev.bce,
        gradNorm: ev.gradNorm,
        probabilities: ev.probabilities,
      },
    ]);
  };

  const stepForward = () => {
    const ev = evaluateModel(current.w0, current.w1);
    let nextW0 = current.w0;
    let nextW1 = current.w1;

    if (method === 'gd') {
      nextW0 -= stepLambda * ev.g0;
      nextW1 -= stepLambda * ev.g1;
    } else {
      const [[h00, h01], [, h11]] = ev.hessian;
      const det = h00 * h11 - h01 * h01;
      if (Math.abs(det) < 1e-10) {
        setIsPlaying(false);
        return;
      }
      const stepW0 = (h11 * ev.g0 - h01 * ev.g1) / det;
      const stepW1 = (h00 * ev.g1 - h01 * ev.g0) / det;
      nextW0 -= stepLambda * stepW0;
      nextW1 -= stepLambda * stepW1;
    }

    const nextEv = evaluateModel(nextW0, nextW1);
    const nextRec: LogisticStepRecord = {
      iteration: current.iteration + 1,
      w0: nextW0,
      w1: nextW1,
      bce: nextEv.bce,
      gradNorm: nextEv.gradNorm,
      probabilities: nextEv.probabilities,
    };

    setHistory((prev) => [...prev.slice(-30), nextRec]);
    if (nextEv.gradNorm < 1e-3) {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlaying) {
      timer = setInterval(stepForward, 450);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, current, method, stepLambda]);

  const isConverged = currentEval.gradNorm < 1e-3;
  const oddsRatioW1 = Math.exp(current.w1);

  const raceSummary = useMemo(() => {
    const runUntilConverged = (algo: 'newton' | 'gd') => {
      let w0 = 0;
      let w1 = 0;
      let steps = 0;
      for (let t = 0; t < 100; t++) {
        const ev = evaluateModel(w0, w1);
        if (ev.gradNorm < 1e-3) break;
        steps++;
        if (algo === 'gd') {
          w0 -= 0.45 * ev.g0;
          w1 -= 0.45 * ev.g1;
        } else {
          const [[h00, h01], [, h11]] = ev.hessian;
          const det = h00 * h11 - h01 * h01;
          w0 -= (h11 * ev.g0 - h01 * ev.g1) / det;
          w1 -= (h00 * ev.g1 - h01 * ev.g0) / det;
        }
      }
      return steps;
    };
    return {
      newtonSteps: runUntilConverged('newton'),
      gdSteps: runUntilConverged('gd'),
    };
  }, []);

  // SVG Sigmoid Curve bounds
  const svgW = 480;
  const svgH = 260;
  const pad = 38;
  const xMin = -2.6;
  const xMax = 2.6;
  const mapX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (svgW - 2 * pad);
  const mapY = (p: number) => svgH - pad - p * (svgH - 2 * pad);

  const sigmoidPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const xv = xMin + (i / 100) * (xMax - xMin);
      const pv = sigmoid(current.w0 + current.w1 * xv);
      pts.push(`${mapX(xv)},${mapY(pv)}`);
    }
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.w0, current.w1]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-semibold text-purple-300 border border-purple-500/30">
              Módulo 4 • Laboratório Interativo
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 1ª vs. 2ª Ordem
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white flex items-center gap-2">
            <GitCommit className="w-6 h-6 text-purple-400" />
            Regressão Logística: Gradiente Descendente vs. Newton-Raphson
          </h2>
        </div>

        <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 self-start">
          <button
            onClick={() => {
              setMethod('newton');
              reset('newton');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              method === 'newton' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Newton-Raphson (H⁻¹∇E)
          </button>
          <button
            onClick={() => {
              setMethod('gd');
              reset('gd');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              method === 'gd' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Gradiente Descendente (∇E)
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <div className="md:col-span-6">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-slate-300">
              {method === 'newton' ? 'Passo de Newton (λ ∈ (0, 1]):' : 'Taxa de Aprendizado (λ):'}
            </span>
            <span className="font-mono text-purple-300">{stepLambda.toFixed(2)}</span>
          </div>
          <input
            type="range"
            aria-label="Tamanho do passo lambda na regressão logística"
            min="0.1"
            max={method === 'newton' ? '1.0' : '1.4'}
            step="0.05"
            value={stepLambda}
            onChange={(e) => setStepLambda(parseFloat(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        <div className="md:col-span-6 flex flex-wrap items-center justify-end gap-2">
          <button
            onClick={stepForward}
            disabled={isConverged}
            className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 disabled:opacity-40 transition"
          >
            <StepForward className="w-4 h-4" />
            Avançar 1 Passo
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={isConverged}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 border border-slate-700 hover:bg-slate-700 disabled:opacity-40 transition"
          >
            {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
            {isPlaying ? 'Pausar' : 'Auto'}
          </button>
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs text-slate-400 border border-slate-800 hover:text-white transition"
          >
            <RotateCcw className="w-4 h-4" />
            Resetar
          </button>
        </div>
      </div>

      {/* Main Plots + Hessian */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-slate-900/90 rounded-xl border border-slate-800 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider">
              Curva Sigmoide σ(w₀ + w₁x) nos Pacientes
            </span>
            {isConverged ? (
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Convergiu em {current.iteration} passos!
              </span>
            ) : (
              <span className="text-purple-300 font-semibold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Passo #{current.iteration}
              </span>
            )}
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} role="img" aria-label="Curva sigmoide ajustada às amostras de pacientes" className="w-full h-auto bg-slate-950/70 rounded-lg border border-slate-800">
            <line x1={pad} y1={mapY(0)} x2={svgW - pad} y2={mapY(0)} stroke="#334155" strokeWidth="1" />
            <line x1={pad} y1={mapY(1)} x2={svgW - pad} y2={mapY(1)} stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={pad} y1={mapY(0.5)} x2={svgW - pad} y2={mapY(0.5)} stroke="#475569" strokeWidth="1" strokeDasharray="4 4" />
            <text x={svgW - pad} y={mapY(0.5) - 5} fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
              limiar p = 0.5
            </text>

            {/* Sigmoid */}
            <polyline fill="none" stroke="#a855f7" strokeWidth="2.5" points={sigmoidPath} />

            {/* Samples */}
            {SAMPLE_DATA.map((pt, i) => (
              <g key={i}>
                <line
                  x1={mapX(pt.x)}
                  y1={mapY(pt.y)}
                  x2={mapX(pt.x)}
                  y2={mapY(current.probabilities[i])}
                  stroke="#fb7185"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                  opacity="0.6"
                />
                <circle
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r="5.5"
                  fill={pt.y === 1 ? '#10b981' : '#f59e0b'}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                >
                  <title>
                    {pt.label} | x={pt.x}, y={pt.y}, p̂={current.probabilities[i].toFixed(3)}
                  </title>
                </circle>
              </g>
            ))}
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Risco alto (y=1)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Saudável (y=0)
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              Benchmark (‖∇E‖ &lt; 10⁻³): Newton = <strong className="text-purple-300">{raceSummary.newtonSteps} passos</strong> vs. GD = <strong className="text-blue-300">{raceSummary.gdSteps} passos</strong>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs space-y-2">
            <div className="font-semibold text-white">Telemetria & Odds Ratio</div>
            <div className="font-mono grid grid-cols-2 gap-2 text-slate-200">
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">w₀ (viés)</div>
                <div className="text-blue-300 font-bold">{current.w0.toFixed(4)}</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">w₁ (colesterol)</div>
                <div className="text-purple-300 font-bold">{current.w1.toFixed(4)}</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">Custo BCE E(w)</div>
                <div className="text-emerald-400 font-bold">{current.bce.toFixed(4)}</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">Odds Ratio e^(w₁)</div>
                <div className="text-amber-300 font-bold">{oddsRatioW1.toFixed(3)}×</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-4 text-xs space-y-2">
            <div className="font-semibold text-purple-300">Matriz Hessiana Atual H(w) = Xᵀ R X</div>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 font-mono text-center text-slate-200">
              <div>
                [ {currentEval.hessian[0][0].toFixed(3)},&nbsp;&nbsp;{currentEval.hessian[0][1].toFixed(3)} ]
              </div>
              <div>
                [ {currentEval.hessian[1][0].toFixed(3)},&nbsp;&nbsp;{currentEval.hessian[1][1].toFixed(3)} ]
              </div>
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              ‖∇E(w)‖₂ = {currentEval.gradNorm.toFixed(5)}
            </div>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 max-h-48">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/80 uppercase text-[10px] text-slate-400 sticky top-0 border-b border-slate-800">
            <tr>
              <th className="px-4 py-2">Passo</th>
              <th className="px-4 py-2">w₀</th>
              <th className="px-4 py-2">w₁</th>
              <th className="px-4 py-2">‖∇E(w)‖</th>
              <th className="px-4 py-2">Custo BCE</th>
              <th className="px-4 py-2">OR = exp(w₁)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {history
              .slice()
              .reverse()
              .map((row) => (
                <tr key={row.iteration} className="hover:bg-slate-800/40">
                  <td className="px-4 py-1.5 text-slate-400">#{row.iteration}</td>
                  <td className="px-4 py-1.5 text-blue-300">{row.w0.toFixed(4)}</td>
                  <td className="px-4 py-1.5 text-purple-300">{row.w1.toFixed(4)}</td>
                  <td className="px-4 py-1.5 text-amber-300">{row.gradNorm.toFixed(5)}</td>
                  <td className="px-4 py-1.5 text-emerald-300">{row.bce.toFixed(4)}</td>
                  <td className="px-4 py-1.5 text-slate-200">{Math.exp(row.w1).toFixed(3)}×</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
