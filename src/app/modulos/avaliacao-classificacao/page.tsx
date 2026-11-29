import React from 'react';
import { Callout } from '@/components/ui/Callout';
import { MathView } from '@/components/ui/MathView';
import { ClassificationMetricsSimulator } from '@/components/simulators/ClassificationMetricsSimulator';
import { Target, ArrowRight, Code2 } from 'lucide-react';
import Link from 'next/link';

export default function ClassificationEvaluationPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
          <span>Módulo 5 • Avaliação de Desempenho em Classificação Binária</span>
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Target className="w-8 h-8 text-cyan-400" />
          Matriz de Confusão, Métricas & Curva ROC/AUC
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-4xl">
          Como transformar probabilidades contínuas <MathView math="\hat{p}_i \in (0, 1)" /> em decisões binárias{' '}
          <MathView math="\hat{y}_i \in \{0, 1\}" /> via limiar de corte <MathView math="L" />, avaliar erros
          Tipo I e Tipo II e comparar classificadores com F1-Score, Curva ROC e AUC.
        </p>
      </div>

      {/* 1. Limiar de Corte e Matriz de Confusão */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          1. Limiar de Corte (Threshold L) & Matriz de Confusão 2 × 2
        </h2>

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 text-center">
          <MathView
            block
            math="\hat{y}_i = \begin{cases} 1, & \text{se } \hat{p}_i \ge L \\ 0, & \text{se } \hat{p}_i < L \end{cases} \qquad (L \in [0, 1], \text{ padrão } L = 0{,}5)"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4 space-y-1.5 text-xs">
            <h4 className="font-bold text-emerald-300">Acertos: TP e TN</h4>
            <p className="text-slate-300">
              • <strong>TP (True Positive):</strong> Real <MathView math="y=1" />, Previsto <MathView math="\hat{y}=1" />.
            </p>
            <p className="text-slate-300">
              • <strong>TN (True Negative):</strong> Real <MathView math="y=0" />, Previsto <MathView math="\hat{y}=0" />.
            </p>
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-4 space-y-1.5 text-xs">
            <h4 className="font-bold text-rose-300">Erros: FP (Tipo I) e FN (Tipo II)</h4>
            <p className="text-slate-300">
              • <strong>FP (False Positive / Erro Tipo I):</strong> Real <MathView math="y=0" />, Previsto <MathView math="\hat{y}=1" />.
            </p>
            <p className="text-slate-300">
              • <strong>FN (False Negative / Erro Tipo II):</strong> Real <MathView math="y=1" />, Previsto <MathView math="\hat{y}=0" />.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Métricas Principais */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          2. Métricas Principais & Exemplo Trabalhado (Pág. 20)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 text-center">
            <div className="text-xs font-bold text-white">Acurácia (Accuracy)</div>
            <MathView block math="\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}" />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 text-center">
            <div className="text-xs font-bold text-emerald-300">Sensibilidade / Recall / TPR</div>
            <MathView block math="TPR = \frac{TP}{TP + FN}" />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 text-center">
            <div className="text-xs font-bold text-blue-300">Precisão / PPV</div>
            <MathView block math="PPV = \frac{TP}{TP + FP}" />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 text-center">
            <div className="text-xs font-bold text-purple-300">Especificidade / TNR & FPR</div>
            <MathView block math="TNR = \frac{TN}{TN + FP}, \quad FPR = 1 - TNR" />
          </div>
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-2 text-center md:col-span-2">
            <div className="text-xs font-bold text-cyan-300">F1-Score (Média Harmônica entre TPR e PPV)</div>
            <MathView block math="F_1 = \frac{2 \cdot TPR \cdot PPV}{TPR + PPV}" />
          </div>
        </div>

        <Callout type="info" title="📘 Exemplo Numérico Trabalhado na Página 20">
          Para <MathView math="Y = [0, 1, 0, 1, 0, 1, 0]^T" /> e{' '}
          <MathView math="\hat{P} = [0{,}1,\; 0{,}7,\; 0{,}8,\; 0{,}2,\; 0{,}3,\; 0{,}9,\; 0{,}6]^T" /> com limiar{' '}
          <MathView math="L = 0{,}6" />, obtemos <MathView math="\hat{Y} = [0, 1, 1, 0, 0, 1, 1]^T" />:{' '}
          <strong>TP = 2, FN = 1, FP = 2, TN = 2</strong>. Logo:
          <div className="mt-2 bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
            <MathView math="TPR = \frac{2}{3} \approx 0{,}67, \qquad PPV = \frac{2}{4} = 0{,}50, \qquad F_1 = \frac{2 \cdot (2/3) \cdot (1/2)}{2/3 + 1/2} = \frac{4}{7} \approx 0{,}57" />
          </div>
        </Callout>
      </section>

      {/* 3. Curva ROC & AUC */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          3. Curva ROC, AUC & Precision × Recall
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Variando o limiar <MathView math="L" /> de <MathView math="1{,}0" /> até <MathView math="0{,}0" />,
          traçamos o compromisso entre detectar positivos (<MathView math="TPR" />) e evitar falsos alarmes (
          <MathView math="FPR = 1 - TNR" />). Quanto mais próxima de <strong>1,0</strong> for a área sob a curva
          (<strong>AUC</strong>), melhor o poder de separação do modelo; a diagonal representa{' '}
          <MathView math="\text{AUC} = 0{,}50" /> (sorteio aleatório).
        </p>

        <ClassificationMetricsSimulator />
      </section>

      {/* 4. Python puro */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <Code2 className="w-6 h-6 text-cyan-400" />
          <span>4. Métricas de Classificação em Python Puro</span>
        </h2>

        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
          <pre>{`Y = [0, 1, 0, 1, 0, 1, 0]
P = [0.1, 0.7, 0.8, 0.2, 0.3, 0.9, 0.6]
L = 0.6

Y_hat = [1 if p >= L else 0 for p in P]
tp = sum(1 for y, yh in zip(Y, Y_hat) if y == 1 and yh == 1)
fn = sum(1 for y, yh in zip(Y, Y_hat) if y == 1 and yh == 0)
fp = sum(1 for y, yh in zip(Y, Y_hat) if y == 0 and yh == 1)
tn = sum(1 for y, yh in zip(Y, Y_hat) if y == 0 and yh == 0)

tpr = tp / (tp + fn)
ppv = tp / (tp + fp)
f1 = 2 * tpr * ppv / (tpr + ppv)
print(f"TP={tp}, FN={fn}, FP={fp}, TN={tn} | TPR={tpr:.2f} | PPV={ppv:.2f} | F1={f1:.2f}")`}</pre>
        </div>
      </section>

      <div className="flex justify-between items-center border-t border-slate-800 pt-6">
        <Link
          href="/modulos/modelos-nao-lineares"
          className="text-xs text-slate-400 hover:text-white transition"
        >
          ← Módulo 4: Modelos Não-Lineares & Newton
        </Link>
        <Link
          href="/modulos/biblioteca"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition"
        >
          <span>Ir para Módulo 6: Biblioteca & Acervo</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
