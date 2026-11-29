'use client';

import React, { useState } from 'react';
import { Layers, Grid, RotateCcw, StepForward, CheckCircle2 } from 'lucide-react';
import { MathView } from '../ui/MathView';
import { solveTwoPointLinearSystem } from '@/lib/math';

export function VectorProjectionSimulator() {
  const [activeTab, setActiveTab] = useState<'projection' | 'gauss'>('projection');

  // Tab 1: 2D Orthogonal Projection onto span(x)
  const [x2, setX2] = useState<number>(1.5);
  const [y1, setY1] = useState<number>(3.0);
  const [y2, setY2] = useState<number>(1.0);

  const x1 = 2.0; // Fixed x1 for clean 2D geometry
  const xDotX = x1 * x1 + x2 * x2;
  const xDotY = x1 * y1 + x2 * y2;
  const wHat = xDotX > 0 ? xDotY / xDotX : 0;
  const yHat1 = wHat * x1;
  const yHat2 = wHat * x2;
  const err1 = y1 - yHat1;
  const err2 = y2 - yHat2;
  const errNorm = Math.sqrt(err1 * err1 + err2 * err2);
  const orthoCheck = x1 * err1 + x2 * err2;

  // SVG coords for projection (-1..5 in x, -1..5 in y)
  const svgW = 420;
  const svgH = 300;
  const toSvgX = (val: number) => 60 + ((val + 0.5) / 5.5) * (svgW - 90);
  const toSvgY = (val: number) => svgH - 40 - ((val + 0.5) / 5.5) * (svgH - 70);

  // Tab 2: Gauss-Jordan 2x2 interactive steps for apartment example
  const [gjStep, setGjStep] = useState<number>(0);
  const [apto1Area, setApto1Area] = useState<number>(40);
  const [apto1Price, setApto1Price] = useState<number>(90000);
  const [apto2Area, setApto2Area] = useState<number>(100);
  const [apto2Price, setApto2Price] = useState<number>(150000);

  const detDiff = apto2Area - apto1Area;
  const isSingular = Math.abs(detDiff) < 1e-6;

  // Build Gauss-Jordan matrices at step 0..3
  const getGaussState = () => {
    if (isSingular) {
      return {
        label: 'Matriz singular! Áreas iguais tornam as linhas linearmente dependentes.',
        left: [
          [1, apto1Area],
          [1, apto2Area],
        ],
        right: [
          [1, 0],
          [0, 1],
        ],
        rhs: [apto1Price, apto2Price],
      };
    }
    const s1 = apto1Area;
    const s2 = apto2Area;
    const d = s2 - s1;

    if (gjStep === 0) {
      return {
        label: 'Passo 0: Matriz aumentada inicial [X | I | y]',
        left: [
          [1, s1],
          [1, s2],
        ],
        right: [
          [1, 0],
          [0, 1],
        ],
        rhs: [apto1Price, apto2Price],
      };
    }
    if (gjStep === 1) {
      return {
        label: 'Passo 1: L₂ ← L₂ - L₁ (zera a coluna 1 na 2ª linha)',
        left: [
          [1, s1],
          [0, d],
        ],
        right: [
          [1, 0],
          [-1, 1],
        ],
        rhs: [apto1Price, apto2Price - apto1Price],
      };
    }
    if (gjStep === 2) {
      return {
        label: `Passo 2: L₂ ← L₂ / ${d} (normaliza o pivô da 2ª linha para 1)`,
        left: [
          [1, s1],
          [0, 1],
        ],
        right: [
          [1, 0],
          [-1 / d, 1 / d],
        ],
        rhs: [apto1Price, (apto2Price - apto1Price) / d],
      };
    }
    const solved = solveTwoPointLinearSystem(s1, apto1Price, s2, apto2Price);
    if (!solved) {
      return {
        label: 'Matriz singular!',
        left: [[1, s1], [1, s2]],
        right: [[1, 0], [0, 1]],
        rhs: [apto1Price, apto2Price],
      };
    }
    return {
      label: `Passo 3: L₁ ← L₁ - ${s1}·L₂ (gera [I | X⁻¹ | w*])`,
      left: [
        [1, 0],
        [0, 1],
      ],
      right: solved.inverse,
      rhs: solved.weights,
    };
  };

  const gjState = getGaussState();
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const fmt = (v: number): string => {
    if (!Number.isFinite(v) || Math.abs(v) < 1e-10) return '0';
    if (Number.isInteger(v)) return v.toString();
    for (let den = 2; den <= 120; den++) {
      const num = Math.round(v * den);
      if (Math.abs(v - num / den) < 1e-8) {
        const g = gcd(Math.abs(num), den);
        const n = num / g;
        const d = den / g;
        if (d === 1) return n.toString();
        return n < 0 ? `-\\frac{${Math.abs(n)}}{${d}}` : `\\frac{${n}}{${d}}`;
      }
    }
    const cleaned = v.toFixed(4).replace(/\.?0+$/, '');
    return cleaned === '-0' ? '0' : cleaned;
  };
  const fmtPlain = (v: number): string => {
    if (!Number.isFinite(v) || Math.abs(v) < 1e-10) return '0';
    if (Number.isInteger(v)) return v.toString();
    const cleaned = v.toFixed(4).replace(/\.?0+$/, '');
    return cleaned === '-0' ? '0' : cleaned;
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-2xl space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-400 border border-blue-500/30">
            Módulo 1 • Laboratório Interativo
          </span>
          <h2 className="mt-2 text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-400" />
            Laboratório Vetorial: Projeção Ortogonal & Gauss-Jordan
          </h2>
        </div>

        <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800">
          <button
            onClick={() => setActiveTab('projection')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'projection'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Projeção em Col(X)
          </button>
          <button
            onClick={() => setActiveTab('gauss')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'gauss'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Gauss-Jordan (N = D)
          </button>
        </div>
      </div>

      {activeTab === 'projection' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-slate-900/80 rounded-xl border border-slate-800 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-semibold uppercase tracking-wider">
                Subespaço gerado por x = [2, {x2.toFixed(1)}]ᵀ
              </span>
              <span className="font-mono text-emerald-400">
                xᵀe = {orthoCheck.toFixed(4)}
              </span>
            </div>

            <svg viewBox={`0 0 ${svgW} ${svgH}`} role="img" aria-label="Gráfico vetorial da projeção ortogonal de y em Col(X)" className="w-full h-auto bg-slate-950/70 rounded-lg border border-slate-800/80">
              <defs>
                <clipPath id="proj-clip">
                  <rect x={16} y={14} width={svgW - 32} height={svgH - 28} />
                </clipPath>
              </defs>
              {/* Axes */}
              <line x1={toSvgX(-0.4)} y1={toSvgY(0)} x2={toSvgX(4.8)} y2={toSvgY(0)} stroke="#334155" strokeWidth="1" />
              <line x1={toSvgX(0)} y1={toSvgY(-0.4)} x2={toSvgX(0)} y2={toSvgY(4.8)} stroke="#334155" strokeWidth="1" />

              <g clipPath="url(#proj-clip)">
                {/* Subspace Col(X) line */}
                <line
                  x1={toSvgX(-0.3 * x1)}
                  y1={toSvgY(-0.3 * x2)}
                  x2={toSvgX(2.4 * x1)}
                  y2={toSvgY(2.4 * x2)}
                  stroke="#1e40af"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Basis vector x */}
                <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(x1)} y2={toSvgY(x2)} stroke="#60a5fa" strokeWidth="2.5" />
                <circle cx={toSvgX(x1)} cy={toSvgY(x2)} r="4" fill="#60a5fa" />
                <text x={toSvgX(x1) + 6} y={toSvgY(x2) + 4} fill="#93c5fd" fontSize="11" fontFamily="monospace">
                  x
                </text>

                {/* Orthogonal error vector e = y - yHat */}
                <line
                  x1={toSvgX(yHat1)}
                  y1={toSvgY(yHat2)}
                  x2={toSvgX(y1)}
                  y2={toSvgY(y2)}
                  stroke="#fb7185"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <text
                  x={toSvgX((y1 + yHat1) / 2) + 8}
                  y={toSvgY((y2 + yHat2) / 2)}
                  fill="#fda4af"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  e (90°)
                </text>

                {/* Projected vector yHat */}
                <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(yHat1)} y2={toSvgY(yHat2)} stroke="#10b981" strokeWidth="3" />
                <circle cx={toSvgX(yHat1)} cy={toSvgY(yHat2)} r="5" fill="#10b981" />
                <text x={toSvgX(yHat1) - 18} y={toSvgY(yHat2) + 16} fill="#34d399" fontSize="11" fontFamily="monospace">
                  ŷ = ŵx
                </text>

                {/* Target vector y */}
                <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(y1)} y2={toSvgY(y2)} stroke="#f59e0b" strokeWidth="2.5" />
                <circle cx={toSvgX(y1)} cy={toSvgY(y2)} r="5" fill="#f59e0b" />
                <text x={toSvgX(y1) + 6} y={toSvgY(y2) - 6} fill="#fcd34d" fontSize="11" fontFamily="monospace">
                  y
                </text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Inclinação do vetor base x₂:</span>
                  <span className="font-mono text-blue-400">{x2.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  aria-label="Inclinação do vetor base x2"
                  min="0.2"
                  max="3.5"
                  step="0.1"
                  value={x2}
                  onChange={(e) => setX2(parseFloat(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Coordenada alvo y₁:</span>
                  <span className="font-mono text-amber-400">{y1.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  aria-label="Coordenada alvo y1"
                  min="0.5"
                  max="4.2"
                  step="0.1"
                  value={y1}
                  onChange={(e) => setY1(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Coordenada alvo y₂:</span>
                  <span className="font-mono text-amber-400">{y2.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  aria-label="Coordenada alvo y2"
                  min="0.2"
                  max="4.2"
                  step="0.1"
                  value={y2}
                  onChange={(e) => setY2(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-2 text-xs">
              <div className="font-semibold text-emerald-300">Telemetria da Projeção</div>
              <div className="font-mono text-slate-200 space-y-1">
                <div>ŵ = (xᵀy)/(xᵀx) = {wHat.toFixed(3)}</div>
                <div>ŷ = [{yHat1.toFixed(2)}, {yHat2.toFixed(2)}]ᵀ</div>
                <div>e = y - ŷ = [{err1.toFixed(2)}, {err2.toFixed(2)}]ᵀ</div>
                <div>‖e‖₂ = {errNorm.toFixed(3)} (mínimo possível)</div>
                <div className="text-emerald-400 font-semibold">
                  Ortogonalidade: xᵀe = {orthoCheck.toFixed(5)} ≈ 0
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Apto 1 Área (m²)</label>
              <input
                type="number"
                value={apto1Area}
                onChange={(e) => {
                  setApto1Area(Number(e.target.value));
                  setGjStep(0);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Apto 1 Preço (R$)</label>
              <input
                type="number"
                value={apto1Price}
                onChange={(e) => {
                  setApto1Price(Number(e.target.value));
                  setGjStep(0);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Apto 2 Área (m²)</label>
              <input
                type="number"
                value={apto2Area}
                onChange={(e) => {
                  setApto2Area(Number(e.target.value));
                  setGjStep(0);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Apto 2 Preço (R$)</label>
              <input
                type="number"
                value={apto2Price}
                onChange={(e) => {
                  setApto2Price(Number(e.target.value));
                  setGjStep(0);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-emerald-300 flex items-center gap-2">
                <Grid className="w-4 h-4" />
                <span>{gjState.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setGjStep((s) => Math.min(3, s + 1))}
                  disabled={gjStep >= 3 || isSingular}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-40 transition"
                >
                  <StepForward className="w-3.5 h-3.5" />
                  Próxima Operação
                </button>
                <button
                  onClick={() => {
                    setApto1Area(40);
                    setApto1Price(90000);
                    setApto2Area(100);
                    setApto2Price(150000);
                    setGjStep(0);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-300 hover:text-white transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Resetar Exemplo
                </button>
              </div>
            </div>

            <div className="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-4 text-center">
              <MathView
                block
                math={`\\left[\\begin{array}{cc|cc|c} ${fmt(gjState.left[0][0])} & ${fmt(
                  gjState.left[0][1]
                )} & ${fmt(gjState.right[0][0])} & ${fmt(gjState.right[0][1])} & ${fmt(
                  gjState.rhs[0]
                )} \\\\ ${fmt(gjState.left[1][0])} & ${fmt(gjState.left[1][1])} & ${fmt(
                  gjState.right[1][0]
                )} & ${fmt(gjState.right[1][1])} & ${fmt(gjState.rhs[1])} \\end{array}\\right]`}
              />
            </div>

            {gjStep === 3 && !isSingular && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Solução exata encontrada com erro zero: <strong>w₀ = {fmtPlain(gjState.rhs[0])}</strong> (valor base) e{' '}
                  <strong>w₁ = {fmtPlain(gjState.rhs[1])}</strong> (preço/m²).
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
