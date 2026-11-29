'use client';

import React, { useState, useMemo } from 'react';
import { Target, Sliders, Sparkles } from 'lucide-react';
import type { ClassificationSample, ClassificationMetrics, RocPoint } from '@/types';

const DATASETS: Record<string, { label: string; defaultL: number; samples: ClassificationSample[] }> = {
  caderno: {
    label: 'Exemplo do Caderno (Pág. 20)',
    defaultL: 0.6,
    samples: [
      { id: 1, yTrue: 0, yProb: 0.1 },
      { id: 2, yTrue: 1, yProb: 0.7 },
      { id: 3, yTrue: 0, yProb: 0.8 },
      { id: 4, yTrue: 1, yProb: 0.2 },
      { id: 5, yTrue: 0, yProb: 0.3 },
      { id: 6, yTrue: 1, yProb: 0.9 },
      { id: 7, yTrue: 0, yProb: 0.6 },
    ],
  },
  forte: {
    label: 'Classificador Forte (Alta AUC)',
    defaultL: 0.5,
    samples: [
      { id: 1, yTrue: 0, yProb: 0.05 },
      { id: 2, yTrue: 0, yProb: 0.18 },
      { id: 3, yTrue: 0, yProb: 0.29 },
      { id: 4, yTrue: 1, yProb: 0.42 },
      { id: 5, yTrue: 0, yProb: 0.35 },
      { id: 6, yTrue: 1, yProb: 0.71 },
      { id: 7, yTrue: 1, yProb: 0.84 },
      { id: 8, yTrue: 1, yProb: 0.95 },
    ],
  },
  desbalanceado: {
    label: 'Base Desbalanceada (15% positivos)',
    defaultL: 0.5,
    samples: [
      { id: 1, yTrue: 0, yProb: 0.04 },
      { id: 2, yTrue: 0, yProb: 0.08 },
      { id: 3, yTrue: 0, yProb: 0.12 },
      { id: 4, yTrue: 0, yProb: 0.15 },
      { id: 5, yTrue: 0, yProb: 0.21 },
      { id: 6, yTrue: 0, yProb: 0.28 },
      { id: 7, yTrue: 0, yProb: 0.39 },
      { id: 8, yTrue: 0, yProb: 0.55 },
      { id: 9, yTrue: 1, yProb: 0.45 },
      { id: 10, yTrue: 1, yProb: 0.78 },
    ],
  },
};

function computeMetrics(samples: ClassificationSample[], threshold: number): ClassificationMetrics {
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

export function ClassificationMetricsSimulator() {
  const [datasetKey, setDatasetKey] = useState<string>('caderno');
  const [threshold, setThreshold] = useState<number>(0.6);
  const [curveMode, setCurveMode] = useState<'roc' | 'pr'>('roc');
  const [rocXAxis, setRocXAxis] = useState<'fpr' | 'tnr'>('fpr');

  const samples = DATASETS[datasetKey].samples;
  const metrics = useMemo(() => computeMetrics(samples, threshold), [samples, threshold]);

  // Sweep thresholds from 1.0 down to 0.0 (step 0.1)
  const rocSweep = useMemo(() => {
    const cutoffs = [1.0, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.0];
    const pts: RocPoint[] = cutoffs.map((th) => {
      const m = computeMetrics(samples, th);
      return {
        threshold: th,
        tpr: m.tpr,
        fpr: m.fpr,
        tnr: m.tnr,
        ppv: m.ppv,
      };
    });
    return pts;
  }, [samples]);

  // Exact ROC & PR points across all unique probabilities to compute accurate AUC
  const exactRoc = useMemo(() => {
    const uniq = Array.from(new Set(samples.map((s) => s.yProb))).sort((a, b) => b - a);
    const thresholds = [1.01, ...uniq, 0.0];
    const pts = thresholds.map((th) => {
      const m = computeMetrics(samples, th);
      return { fpr: m.fpr, tpr: m.tpr, tnr: m.tnr, ppv: m.ppv };
    });
    let auc = 0;
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i].fpr - pts[i - 1].fpr;
      const avgY = (pts[i].tpr + pts[i - 1].tpr) / 2;
      auc += dx * avgY;
    }
    return { pts, auc };
  }, [samples]);

  const svgW = 360;
  const svgH = 260;
  const pad = 38;
  const mapX = (v: number) => pad + v * (svgW - 2 * pad);
  const mapY = (v: number) => svgH - pad - v * (svgH - 2 * pad);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30">
              Módulo 5 • Laboratório Interativo
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Limiar, Matriz de Confusão & ROC/AUC
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-cyan-400" />
            Simulador de Threshold, Métricas & Curva ROC
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(DATASETS).map(([key, ds]) => (
            <button
              key={key}
              onClick={() => {
                setDatasetKey(key);
                setThreshold(ds.defaultL);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                datasetKey === key
                  ? 'bg-cyan-600/30 border-cyan-500 text-cyan-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {ds.label}
            </button>
          ))}
        </div>
      </div>

      {/* Threshold Slider */}
      <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Limiar de Corte (Threshold L): classifica ŷ = 1 se p̂ ≥ L
          </span>
          <span className="font-mono text-lg font-bold text-cyan-300">L = {threshold.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={threshold}
          onChange={(e) => setThreshold(parseFloat(e.target.value))}
          className="w-full accent-cyan-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>0.00 (Prevê tudo 1)</span>
          <span>0.50 (Neutro)</span>
          <span>0.60 (Exemplo Pág. 20)</span>
          <span>1.00 (Rigor máximo)</span>
        </div>
      </div>

      {/* Sample-by-sample classification strip */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Classificação Individual das Amostras (p̂ᵢ ≥ {threshold.toFixed(2)} ⇒ ŷᵢ = 1)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {samples.map((s) => {
            const pred = s.yProb >= threshold ? 1 : 0;
            const outcome =
              s.yTrue === 1 && pred === 1
                ? 'TP'
                : s.yTrue === 0 && pred === 0
                ? 'TN'
                : s.yTrue === 0 && pred === 1
                ? 'FP'
                : 'FN';
            const badgeStyle =
              outcome === 'TP'
                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                : outcome === 'TN'
                ? 'border-blue-500/40 bg-blue-950/30 text-blue-300'
                : outcome === 'FP'
                ? 'border-amber-500/40 bg-amber-950/30 text-amber-300'
                : 'border-rose-500/40 bg-rose-950/30 text-rose-300';

            return (
              <div key={s.id} className={`rounded-xl border p-2.5 text-xs font-mono ${badgeStyle}`}>
                <div className="flex items-center justify-between font-bold">
                  <span className="text-[10px] text-slate-400">#{s.id}</span>
                  <span>{outcome}</span>
                </div>
                <div className="mt-1 text-[11px] text-slate-200">y={s.yTrue} | p̂={s.yProb.toFixed(1)}</div>
                <div className="text-[11px] text-slate-400">ŷ={pred}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confusion Matrix + ROC Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 2x2 Matrix + Metric Cards */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Matriz de Confusão (2 × 2)
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div />
              <div className="text-[11px] font-semibold text-slate-300 py-1">Previsto: ŷ = 1</div>
              <div className="text-[11px] font-semibold text-slate-300 py-1">Previsto: ŷ = 0</div>

              <div className="text-[11px] font-semibold text-slate-300 flex items-center justify-end pr-2">
                Real: y = 1
              </div>
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3">
                <div className="text-[10px] text-emerald-400 font-semibold">TP (Verd. Positivo)</div>
                <div className="text-2xl font-mono font-bold text-white">{metrics.tp}</div>
              </div>
              <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3">
                <div className="text-[10px] text-rose-400 font-semibold">FN (Erro Tipo II)</div>
                <div className="text-2xl font-mono font-bold text-white">{metrics.fn}</div>
              </div>

              <div className="text-[11px] font-semibold text-slate-300 flex items-center justify-end pr-2">
                Real: y = 0
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 p-3">
                <div className="text-[10px] text-amber-400 font-semibold">FP (Erro Tipo I)</div>
                <div className="text-2xl font-mono font-bold text-white">{metrics.fp}</div>
              </div>
              <div className="rounded-xl border border-blue-500/40 bg-blue-950/30 p-3">
                <div className="text-[10px] text-blue-400 font-semibold">TN (Verd. Negativo)</div>
                <div className="text-2xl font-mono font-bold text-white">{metrics.tn}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
              <div className="text-[10px] text-slate-400 font-sans">Acurácia</div>
              <div className="text-lg font-bold text-white">{(metrics.accuracy * 100).toFixed(1)}%</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
              <div className="text-[10px] text-slate-400 font-sans">Recall / TPR</div>
              <div className="text-lg font-bold text-emerald-400">{metrics.tpr.toFixed(3)}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
              <div className="text-[10px] text-slate-400 font-sans">Precisão / PPV</div>
              <div className="text-lg font-bold text-blue-400">{metrics.ppv.toFixed(3)}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
              <div className="text-[10px] text-slate-400 font-sans">Especificidade / TNR</div>
              <div className="text-lg font-bold text-purple-300">{metrics.tnr.toFixed(3)}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
              <div className="text-[10px] text-slate-400 font-sans">FPR (1 - TNR)</div>
              <div className="text-lg font-bold text-amber-300">{metrics.fpr.toFixed(3)}</div>
            </div>
            <div className="rounded-xl border border-cyan-500/40 bg-cyan-950/20 p-3">
              <div className="text-[10px] text-cyan-300 font-sans font-semibold">F1-Score</div>
              <div className="text-lg font-bold text-cyan-300">{metrics.f1.toFixed(3)}</div>
            </div>
          </div>
        </div>

        {/* Right: ROC / PR Curve SVG */}
        <div className="lg:col-span-6 bg-slate-900/80 rounded-xl border border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {curveMode === 'roc'
                  ? rocXAxis === 'fpr'
                    ? 'Curva ROC (TPR vs. FPR)'
                    : 'Curva ROC (TPR vs. TNR • Caderno)'
                  : 'Curva Precision × Recall'}
              </div>
              <div className="text-xs font-mono text-cyan-300 mt-0.5">
                AUC (Área sob a ROC) = {exactRoc.auc.toFixed(3)}
              </div>
            </div>
            <div className="flex flex-wrap gap-1 rounded-lg bg-slate-950 p-1 border border-slate-800">
              <button
                onClick={() => {
                  setCurveMode('roc');
                  setRocXAxis('fpr');
                }}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  curveMode === 'roc' && rocXAxis === 'fpr' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                }`}
              >
                ROC (FPR)
              </button>
              <button
                onClick={() => {
                  setCurveMode('roc');
                  setRocXAxis('tnr');
                }}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  curveMode === 'roc' && rocXAxis === 'tnr' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                }`}
              >
                ROC (TNR)
              </button>
              <button
                onClick={() => setCurveMode('pr')}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  curveMode === 'pr' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                }`}
              >
                PR
              </button>
            </div>
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto bg-slate-950/70 rounded-lg border border-slate-800">
            <line x1={pad} y1={svgH - pad} x2={svgW - pad} y2={svgH - pad} stroke="#334155" strokeWidth="1.5" />
            <line x1={pad} y1={pad} x2={pad} y2={svgH - pad} stroke="#334155" strokeWidth="1.5" />

            {curveMode === 'roc' ? (
              <>
                <text x={svgW - pad} y={svgH - 12} fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">
                  {rocXAxis === 'fpr' ? 'FPR (1 - TNR) →' : 'TNR (Especificidade) →'}
                </text>
                <text x={pad} y={20} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  ↑ TPR (Recall)
                </text>
                {/* Random baseline diagonal */}
                <line
                  x1={mapX(0)}
                  y1={mapY(rocXAxis === 'fpr' ? 0 : 1)}
                  x2={mapX(1)}
                  y2={mapY(rocXAxis === 'fpr' ? 1 : 0)}
                  stroke="#475569"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
                {/* ROC Polyline */}
                <polyline
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                  points={exactRoc.pts
                    .map((p) => `${mapX(rocXAxis === 'fpr' ? p.fpr : p.tnr)},${mapY(p.tpr)}`)
                    .join(' ')}
                />
                {/* Current threshold dot */}
                <circle
                  cx={mapX(rocXAxis === 'fpr' ? metrics.fpr : metrics.tnr)}
                  cy={mapY(metrics.tpr)}
                  r="6"
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </>
            ) : (
              <>
                <text x={svgW - pad} y={svgH - 12} fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">
                  Recall (TPR) →
                </text>
                <text x={pad} y={20} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  ↑ Precision (PPV)
                </text>
                <polyline
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  points={exactRoc.pts.map((p) => `${mapX(p.tpr)},${mapY(p.ppv)}`).join(' ')}
                />
                <circle
                  cx={mapX(metrics.tpr)}
                  cy={mapY(metrics.ppv)}
                  r="6"
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Threshold Sweep Table */}
      <div className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Tabela de Limiares (L = 1.0 até 0.0)
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 max-h-52">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 uppercase text-[10px] text-slate-400 sticky top-0 border-b border-slate-800">
              <tr>
                <th className="px-3 py-2">Limiar L</th>
                <th className="px-3 py-2">TPR (Recall)</th>
                <th className="px-3 py-2">TNR (Espec.)</th>
                <th className="px-3 py-2">FPR (1-TNR)</th>
                <th className="px-3 py-2">PPV (Prec.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {rocSweep.map((row, idx) => (
                <tr
                  key={idx}
                  onClick={() => setThreshold(row.threshold)}
                  className={`cursor-pointer hover:bg-slate-800/60 transition ${
                    Math.abs(row.threshold - threshold) < 0.03 ? 'bg-cyan-950/40 text-cyan-200' : ''
                  }`}
                >
                  <td className="px-3 py-1.5 font-bold">{row.threshold.toFixed(1)}</td>
                  <td className="px-3 py-1.5 text-emerald-300">{row.tpr.toFixed(3)}</td>
                  <td className="px-3 py-1.5 text-purple-300">{row.tnr.toFixed(3)}</td>
                  <td className="px-3 py-1.5 text-amber-300">{row.fpr.toFixed(3)}</td>
                  <td className="px-3 py-1.5 text-blue-300">{row.ppv.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
