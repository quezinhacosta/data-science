'use client';

import React, { useState, useMemo } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';

const TRAIN_PTS = [
  { x: -2.0, y: 2.2 },
  { x: -1.2, y: 0.4 },
  { x: -0.4, y: 1.3 },
  { x: 0.4, y: 0.8 },
  { x: 1.2, y: 2.7 },
  { x: 2.0, y: 3.1 },
];

const VAL_PTS = [
  { x: -1.6, y: 1.4 },
  { x: -0.8, y: 0.7 },
  { x: 0.8, y: 1.8 },
  { x: 1.6, y: 2.7 },
];

function fitPolynomialRidge(degree: number, alpha: number) {
  const m = degree + 1;
  const A: number[][] = Array.from({ length: m }, () => new Array(m).fill(0));
  const b: number[] = new Array(m).fill(0);

  for (const pt of TRAIN_PTS) {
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
  const mse = (pts: typeof TRAIN_PTS) =>
    pts.reduce((acc, pt) => acc + (predict(pt.x) - pt.y) ** 2, 0) / pts.length;

  const weightNormSq = weights.slice(1).reduce((acc, w) => acc + w * w, 0);
  return {
    weights,
    predict,
    trainMse: mse(TRAIN_PTS),
    valMse: mse(VAL_PTS),
    penalty: alpha * weightNormSq,
    weightNorm: Math.sqrt(weightNormSq),
  };
}

export function OverfittingRegularizationSimulator() {
  const [degree, setDegree] = useState<number>(5);
  const [alpha, setAlpha] = useState<number>(0);

  const model = useMemo(() => fitPolynomialRidge(degree, alpha), [degree, alpha]);

  const svgW = 480;
  const svgH = 250;
  const pad = 36;
  const xMin = -2.3;
  const xMax = 2.3;
  const yMin = -0.5;
  const yMax = 4.2;

  const mapX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (svgW - 2 * pad);
  const mapY = (y: number) => svgH - pad - ((y - yMin) / (yMax - yMin)) * (svgH - 2 * pad);

  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = xMin + (i / 100) * (xMax - xMin);
      pts.push(`${mapX(x)},${mapY(model.predict(x))}`);
    }
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model]);

  const regime =
    degree === 1
      ? { label: 'Subajuste (Underfitting)', style: 'bg-amber-500/20 text-amber-300 border-amber-500/40' }
      : degree === 2
      ? { label: 'Ajuste Ideal (Fitted)', style: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' }
      : alpha < 0.3
      ? { label: 'Sobreajuste (Overfitting!)', style: 'bg-rose-500/20 text-rose-300 border-rose-500/40' }
      : { label: 'Complexidade Controlada por Ω(w)', style: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-xl space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Laboratório: Treino vs. Validação & Regularização L2
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2 mt-1">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            Simulador de Overfitting & Penalidade Ω(w)
          </h3>
        </div>
        <span className={`px-3 py-1.5 rounded-lg border text-xs font-semibold self-start ${regime.style}`}>
          {regime.label}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <div>
          <div className="text-xs font-semibold text-slate-300 mb-2">
            Grau do Polinômio (Capacidade do Modelo):
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { d: 1, label: 'Grau 1' },
              { d: 2, label: 'Grau 2' },
              { d: 4, label: 'Grau 4' },
              { d: 5, label: 'Grau 5' },
            ].map((item) => (
              <button
                key={item.d}
                onClick={() => setDegree(item.d)}
                className={`py-1.5 rounded-lg text-xs font-semibold border transition ${
                  degree === item.d
                    ? 'bg-cyan-600/30 border-cyan-500 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold mb-2">
            <span className="text-slate-300">Regularização L2 (α em Ω(w) = α‖w‖₂²):</span>
            <span className="font-mono text-cyan-300">α = {alpha.toFixed(2)}</span>
          </div>
          <input
            type="range"
            aria-label="Regularização L2 alpha"
            min="0"
            max="3"
            step="0.1"
            value={alpha}
            onChange={(e) => setAlpha(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 bg-slate-900/90 rounded-xl border border-slate-800 p-4">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} role="img" aria-label="Curva polinomial ajustada nos dados de treino e validação" className="w-full h-auto bg-slate-950/70 rounded-lg border border-slate-800">
            <defs>
              <clipPath id="overfit-clip">
                <rect x={pad} y={pad / 2} width={svgW - 2 * pad} height={svgH - 1.5 * pad} />
              </clipPath>
            </defs>
            <line x1={pad} y1={svgH - pad} x2={svgW - pad} y2={svgH - pad} stroke="#334155" strokeWidth="1" />
            <line x1={pad} y1={pad / 2} x2={pad} y2={svgH - pad} stroke="#334155" strokeWidth="1" />

            <g clipPath="url(#overfit-clip)">
              <polyline fill="none" stroke="#06b6d4" strokeWidth="2.5" points={curvePoints} />
              {TRAIN_PTS.map((pt, i) => (
                <circle key={`tr-${i}`} cx={mapX(pt.x)} cy={mapY(pt.y)} r="5" fill="#3b82f6" stroke="#fff" strokeWidth="1.5" />
              ))}
              {VAL_PTS.map((pt, i) => (
                <rect
                  key={`va-${i}`}
                  x={mapX(pt.x) - 4.5}
                  y={mapY(pt.y) - 4.5}
                  width="9"
                  height="9"
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                  transform={`rotate(45 ${mapX(pt.x)} ${mapY(pt.y)})`}
                />
              ))}
            </g>
          </svg>
          <div className="flex flex-wrap gap-4 text-[11px] text-slate-400 mt-2">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" /> Treino (X_train)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-500 rotate-45 inline-block" /> Validação (X_val)
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-3 text-xs font-mono">
          <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-3">
            <div className="text-[11px] font-sans text-slate-400">Erro no Treino E_train(w)</div>
            <div className="text-xl font-bold text-blue-300 mt-0.5">{model.trainMse.toFixed(4)}</div>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
            <div className="text-[11px] font-sans text-slate-400">Erro na Validação E_val(w)</div>
            <div className="text-xl font-bold text-amber-300 mt-0.5">{model.valMse.toFixed(4)}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-1">
            <div className="text-[11px] font-sans text-slate-400">Complexidade dos Pesos</div>
            <div className="text-slate-200">‖w‖₂ = {model.weightNorm.toFixed(3)}</div>
            <div className="text-cyan-300">Ω(w) = {model.penalty.toFixed(3)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
