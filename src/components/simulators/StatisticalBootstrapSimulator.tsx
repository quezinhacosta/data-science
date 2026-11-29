'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { BarChart2, Shuffle, Play, RotateCcw, Sparkles } from 'lucide-react';
import type { BootstrapResult } from '@/types';

/** Aproximação numérica de erf(x) (Abramowitz & Stegun) para CDF Normal exata. */
function erfApprox(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1.0 / (1.0 + p * ax);
  const y = 1.0 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

function normalCdf(x: number, mu: number, sigma: number): number {
  return 0.5 * (1 + erfApprox((x - mu) / (sigma * Math.SQRT2)));
}

function normalPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return (1 / (Math.sqrt(2 * Math.PI) * sigma)) * Math.exp(-0.5 * z * z);
}

const CONFIDENCE_LEVELS = [
  { label: '90% (z = 1.645)', alpha: 0.1, z: 1.6449 },
  { label: '95% (z = 1.960)', alpha: 0.05, z: 1.96 },
  { label: '99% (z = 2.576)', alpha: 0.01, z: 2.5758 },
];

export function StatisticalBootstrapSimulator() {
  const [tab, setTab] = useState<'normal' | 'bootstrap'>('normal');

  // ==================== TAB 1: NORMAL & Z-SCORE ====================
  const [mu, setMu] = useState<number>(8);
  const [sigma, setSigma] = useState<number>(2);
  const [xObs, setXObs] = useState<number>(10);
  const [sampleN, setSampleN] = useState<number>(25);
  const [confIdx, setConfIdx] = useState<number>(1);

  const zCrit = CONFIDENCE_LEVELS[confIdx].z;
  const zScore = (xObs - mu) / sigma;
  const cdfVal = normalCdf(xObs, mu, sigma);
  const seMean = sigma / Math.sqrt(sampleN);
  const lbPop = mu - sigma * zCrit;
  const ubPop = mu + sigma * zCrit;
  const lbMean = mu - seMean * zCrit;
  const ubMean = mu + seMean * zCrit;

  useEffect(() => {
    const minSlider = Number((mu - 3.5 * sigma).toFixed(1));
    const maxSlider = Number((mu + 3.5 * sigma).toFixed(1));
    setXObs((prev) => Math.min(maxSlider, Math.max(minSlider, prev)));
  }, [mu, sigma]);

  const svgW = 500;
  const svgH = 240;
  const pad = 35;
  const xMin = mu - 4 * sigma;
  const xMax = mu + 4 * sigma;
  const maxPdf = normalPdf(mu, mu, sigma);

  const mapX = (val: number) => pad + ((val - xMin) / (xMax - xMin)) * (svgW - 2 * pad);
  const mapY = (pdf: number) => svgH - pad - (pdf / (maxPdf * 1.15)) * (svgH - 2 * pad);

  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const xv = xMin + (i / 120) * (xMax - xMin);
      pts.push(`${mapX(xv)},${mapY(normalPdf(xv, mu, sigma))}`);
    }
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mu, sigma]);

  const ciPolygonPoints = useMemo(() => {
    const pts: string[] = [`${mapX(lbPop)},${svgH - pad}`];
    for (let i = 0; i <= 80; i++) {
      const xv = lbPop + (i / 80) * (ubPop - lbPop);
      pts.push(`${mapX(xv)},${mapY(normalPdf(xv, mu, sigma))}`);
    }
    pts.push(`${mapX(ubPop)},${svgH - pad}`);
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mu, sigma, lbPop, ubPop]);

  const meanCiPolygonPoints = useMemo(() => {
    const pts: string[] = [`${mapX(lbMean)},${svgH - pad}`];
    for (let i = 0; i <= 40; i++) {
      const xv = lbMean + (i / 40) * (ubMean - lbMean);
      pts.push(`${mapX(xv)},${mapY(normalPdf(xv, mu, sigma))}`);
    }
    pts.push(`${mapX(ubMean)},${svgH - pad}`);
    return pts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mu, sigma, lbMean, ubMean]);

  // ==================== TAB 2: BOOTSTRAP ====================
  const [rawInput, setRawInput] = useState<string>('7, 10, 8, 8, 7');
  const [numB, setNumB] = useState<number>(1000);
  const [lastSingleDraw, setLastSingleDraw] = useState<{ sample: number[]; mean: number } | null>(null);
  const [bootResult, setBootResult] = useState<BootstrapResult | null>(null);

  const baseSample = useMemo(() => {
    const parsed = rawInput
      .split(',')
      .map((s) => parseFloat(s.trim()))
      .filter((n) => !isNaN(n));
    return parsed.length >= 2 ? parsed : [7, 10, 8, 8, 7];
  }, [rawInput]);

  const sampleMean = baseSample.reduce((a, b) => a + b, 0) / baseSample.length;

  const drawOneSample = () => {
    const n = baseSample.length;
    const draw: number[] = [];
    for (let i = 0; i < n; i++) {
      draw.push(baseSample[Math.floor(Math.random() * n)]);
    }
    const mean = draw.reduce((a, b) => a + b, 0) / n;
    setLastSingleDraw({ sample: draw, mean });
  };

  const runFullBootstrap = () => {
    const n = baseSample.length;
    const samples: number[][] = [];
    const means: number[] = [];

    for (let b = 0; b < numB; b++) {
      const draw: number[] = [];
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const val = baseSample[Math.floor(Math.random() * n)];
        draw.push(val);
        sum += val;
      }
      if (b < 5) samples.push(draw);
      means.push(sum / n);
    }

    const meanOfMeans = means.reduce((a, b) => a + b, 0) / numB;
    const variance = means.reduce((a, m) => a + (m - meanOfMeans) ** 2, 0) / numB;
    const stdError = Math.sqrt(variance);
    const z95 = 1.96;

    setLastSingleDraw({ sample: samples[0], mean: means[0] });
    setBootResult({
      samples,
      means,
      meanOfMeans,
      stdError,
      ciLower: meanOfMeans - z95 * stdError,
      ciUpper: meanOfMeans + z95 * stdError,
    });
  };

  // Histogram bins for Bootstrap means
  const histogramBins = useMemo(() => {
    if (!bootResult || bootResult.means.length === 0) return [];
    const minM = Math.min(...bootResult.means);
    const maxM = Math.max(...bootResult.means);
    const numBins = 14;
    const span = Math.max(1e-6, maxM - minM);
    const binWidth = span / numBins;
    const counts = new Array<number>(numBins).fill(0);

    for (const m of bootResult.means) {
      const idx = Math.min(numBins - 1, Math.floor((m - minM) / binWidth));
      counts[idx]++;
    }
    const maxCount = Math.max(...counts, 1);
    return counts.map((count, i) => ({
      count,
      heightRatio: count / maxCount,
      start: minM + i * binWidth,
      end: minM + (i + 1) * binWidth,
    }));
  }, [bootResult]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-100 shadow-2xl space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30">
              Módulo 3 • Laboratório Interativo
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Incerteza na Prática
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-amber-400" />
            {tab === 'normal'
              ? 'Explorador Normal, Z-Score, CDF/PPF & Intervalo de Confiança'
              : 'Simulador de Reamostragem Bootstrap'}
          </h2>
        </div>

        <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 self-start">
          <button
            onClick={() => setTab('normal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              tab === 'normal' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Normal & Z-Score
          </button>
          <button
            onClick={() => setTab('bootstrap')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              tab === 'bootstrap' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Bootstrap (B Reamostras)
          </button>
        </div>
      </div>

      {tab === 'normal' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-slate-900/90 rounded-xl border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider">
                Curva Normal N(μ={mu.toFixed(1)}, σ²={(sigma * sigma).toFixed(1)})
              </span>
              <span className="font-mono text-amber-300">
                z = {zScore.toFixed(2)} | CDF = {(cdfVal * 100).toFixed(1)}%
              </span>
            </div>

            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto bg-slate-950/70 rounded-lg border border-slate-800">
              {/* Population CI shaded area */}
              <polygon points={ciPolygonPoints} fill="#10b981" opacity="0.18" />
              {/* Sample mean CI shaded area (depends on N) */}
              <polygon points={meanCiPolygonPoints} fill="#06b6d4" opacity="0.35" />

              {/* Baseline */}
              <line x1={pad} y1={svgH - pad} x2={svgW - pad} y2={svgH - pad} stroke="#334155" strokeWidth="1.5" />

              {/* Mean vertical line */}
              <line
                x1={mapX(mu)}
                y1={pad - 10}
                x2={mapX(mu)}
                y2={svgH - pad}
                stroke="#64748b"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />

              {/* Normal PDF */}
              <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points={curvePoints} />

              {/* Observed X vertical marker */}
              {xObs >= xMin && xObs <= xMax && (
                <g>
                  <line
                    x1={mapX(xObs)}
                    y1={mapY(normalPdf(xObs, mu, sigma))}
                    x2={mapX(xObs)}
                    y2={svgH - pad}
                    stroke="#3b82f6"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx={mapX(xObs)}
                    cy={mapY(normalPdf(xObs, mu, sigma))}
                    r="5"
                    fill="#3b82f6"
                    stroke="#fff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={mapX(xObs)}
                    y={svgH - 14}
                    fill="#60a5fa"
                    fontSize="10"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    x={xObs.toFixed(1)}
                  </text>
                </g>
              )}

              <text x={mapX(mu)} y={svgH - 14} fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                μ={mu.toFixed(1)}
              </text>
            </svg>

            <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/40 border border-emerald-400 inline-block" />
                IC da variável (μ ± z·σ)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500/60 border border-cyan-400 inline-block" />
                IC da média (μ ± z·σ/√N)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-400 font-sans">Z-Score</div>
                <div className="text-blue-400 font-bold text-sm">{zScore >= 0 ? `+${zScore.toFixed(3)}` : zScore.toFixed(3)}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-400 font-sans">CDF F(x) = Pr(X≤x)</div>
                <div className="text-amber-300 font-bold text-sm">{(cdfVal * 100).toFixed(2)}%</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-400 font-sans">Erro Padrão (σ/√N)</div>
                <div className="text-emerald-400 font-bold text-sm">{seMean.toFixed(3)}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-400 font-sans">PPF z_(1-α/2)</div>
                <div className="text-purple-300 font-bold text-sm">{zCrit.toFixed(3)}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Média Populacional (μ):</span>
                  <span className="font-mono text-amber-400">{mu.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-2"
                  max="15"
                  step="0.5"
                  value={mu}
                  onChange={(e) => setMu(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Desvio Padrão (σ):</span>
                  <span className="font-mono text-amber-400">{sigma.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.1"
                  value={sigma}
                  onChange={(e) => setSigma(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Valor Observado (x):</span>
                  <span className="font-mono text-blue-400">{xObs.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={mu - 3.5 * sigma}
                  max={mu + 3.5 * sigma}
                  step="0.1"
                  value={xObs}
                  onChange={(e) => setXObs(parseFloat(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Tamanho da Amostra (N para SE):</span>
                  <span className="font-mono text-emerald-400">N = {sampleN}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  step="1"
                  value={sampleN}
                  onChange={(e) => setSampleN(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="text-xs text-slate-300 mb-1.5">Nível de Confiança (1 - α):</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {CONFIDENCE_LEVELS.map((c, idx) => (
                    <button
                      key={c.label}
                      onClick={() => setConfIdx(idx)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-mono border transition ${
                        confIdx === idx
                          ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {c.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs space-y-2">
              <div className="font-semibold text-emerald-300">Intervalos Calculados</div>
              <div className="font-mono text-slate-200 space-y-1">
                <div>IC da variável (μ ± z·σ): [{lbPop.toFixed(2)}, {ubPop.toFixed(2)}]</div>
                <div className="text-emerald-300 font-semibold">
                  IC da média (μ ± z·σ/√N): [{lbMean.toFixed(2)}, {ubMean.toFixed(2)}]
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ==================== TAB 2: BOOTSTRAP ==================== */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="md:col-span-6">
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Amostra Original X (valores separados por vírgula):
              </label>
              <input
                type="text"
                value={rawInput}
                onChange={(e) => {
                  setRawInput(e.target.value);
                  setBootResult(null);
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-white"
              />
              <div className="text-[11px] text-slate-400 mt-1">
                N = {baseSample.length} elementos | Média original x̄ = <span className="text-amber-300 font-mono">{sampleMean.toFixed(3)}</span>
              </div>
            </div>

            <div className="md:col-span-6">
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Número de Universos Paralelos (B):
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[50, 200, 1000, 2000].map((val) => (
                  <button
                    key={val}
                    onClick={() => setNumB(val)}
                    className={`py-2 rounded-lg text-xs font-mono border transition ${
                      numB === val
                        ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    B = {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={drawOneSample}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-500 transition"
            >
              <Shuffle className="w-4 h-4" />
              Sortear 1 Amostra Sintética X*
            </button>

            <button
              onClick={runFullBootstrap}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 transition shadow-lg shadow-emerald-600/20"
            >
              <Play className="w-4 h-4" />
              Executar {numB} Reamostragens Bootstrap
            </button>

            <button
              onClick={() => {
                setRawInput('7, 10, 8, 8, 7');
                setLastSingleDraw(null);
                setBootResult(null);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs text-slate-400 hover:text-white ml-auto"
            >
              <RotateCcw className="w-4 h-4" />
              Resetar
            </button>
          </div>

          {lastSingleDraw && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4 text-xs font-mono">
              <span className="text-amber-300 font-sans font-semibold">Última amostra sorteada com reposição X*: </span>
              [{lastSingleDraw.sample.join(', ')}] →{' '}
              <span className="text-white font-bold">θ* = {lastSingleDraw.mean.toFixed(3)}</span>
            </div>
          )}

          {bootResult && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 bg-slate-900/90 rounded-xl border border-slate-800 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold uppercase tracking-wider">
                    Distribuição Empírica das Médias Bootstrap ({numB} reamostras)
                  </span>
                  <span className="font-mono text-emerald-400">θ̄ = {bootResult.meanOfMeans.toFixed(3)}</span>
                </div>
                <div className="h-44 flex items-end gap-1 pt-4 px-2 bg-slate-950/70 rounded-lg border border-slate-800">
                  {histogramBins.map((bin, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                      <div
                        className="w-full bg-emerald-500/70 hover:bg-emerald-400 rounded-t transition-all"
                        style={{ height: `${Math.max(4, bin.heightRatio * 100)}%` }}
                        title={`[${bin.start.toFixed(2)}, ${bin.end.toFixed(2)}]: ${bin.count} amostras`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>{histogramBins[0]?.start.toFixed(2)}</span>
                  <span>Centro: {bootResult.meanOfMeans.toFixed(2)}</span>
                  <span>{histogramBins[histogramBins.length - 1]?.end.toFixed(2)}</span>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-3 text-xs">
                <div className="font-semibold text-emerald-300">Resumo Estatístico do Bootstrap</div>
                <div className="font-mono space-y-1.5 text-slate-200">
                  <div>Média θ̄: <span className="text-white font-bold">{bootResult.meanOfMeans.toFixed(4)}</span></div>
                  <div>Desvio Padrão σ_θ̄: <span className="text-amber-300 font-bold">{bootResult.stdError.toFixed(4)}</span></div>
                  <div>IC 95% Empírico:</div>
                  <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-800 text-emerald-300 font-bold text-center">
                    [{bootResult.ciLower.toFixed(3)}, {bootResult.ciUpper.toFixed(3)}]
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Aumente <strong>B</strong> (ex.: de 50 para 2000) e execute novamente para observar a
                  estabilização de <code className="text-amber-300">σ_θ̄</code>.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
