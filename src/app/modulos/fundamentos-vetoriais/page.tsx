import React from 'react';
import { Callout } from '@/components/ui/Callout';
import { MathView } from '@/components/ui/MathView';
import { VectorProjectionSimulator } from '@/components/simulators/VectorProjectionSimulator';
import { Layers, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function VectorFoundationsPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
          <span>Módulo 1 • Fundamentos Vetoriais & Álgebra Linear</span>
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Layers className="w-8 h-8 text-blue-400" />
          Fundamentos Vetoriais & Equação Normal
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-4xl">
          Convenção de vetores coluna, produto escalar, as duas visões da multiplicação matricial{' '}
          <MathView math="Xw" />, resolução exata por Gauss-Jordan (<MathView math="N=D" />), projeção
          ortogonal em <MathView math="\mathrm{Col}(X)" /> e premissas de existência da inversa.
        </p>
      </div>

      {/* 1. Produto Escalar & Convenção Vetor Coluna */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          1. Convenção de Vetor Coluna & Produto Escalar (Dot Product)
        </h2>

        <Callout type="intuition" title="💡 Produto Escalar como Ponderador de Atributos">
          Por convenção da disciplina, todo vetor é representado como uma <strong>matriz coluna</strong>{' '}
          (<MathView math="D \times 1" />). O produto escalar entre dois vetores <MathView math="u, v \in \mathbb{R}^D" />{' '}
          mede exatamente a soma ponderada das características pelos pesos do modelo:
        </Callout>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-center space-y-2">
          <MathView
            block
            math="u^T v = \sum_{i=1}^{D} u_i \cdot v_i \qquad \Longrightarrow \qquad \hat{y} = w^T x = w_0 + w_1 x_1 + \dots + w_D x_D"
          />
          <p className="text-xs text-slate-400">
            Adicionando a coluna fixa de <MathView math="1" />s em <MathView math="X" />, o intercepto{' '}
            <MathView math="w_0" /> entra diretamente no produto escalar.
          </p>
        </div>
      </section>

      {/* 2. Representação Matricial & Duas Visões de Xw */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          2. Anatomia de Y = Xw & As Duas Visões da Multiplicação
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs text-blue-400 font-semibold">
              <MathView math="X \in \mathbb{R}^{N \times D}" />
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Matriz de dados: cada <strong>linha i</strong> representa um objeto (ex.: apartamento) e cada{' '}
              <strong>coluna j</strong> representa um atributo (ex.: área, quartos).
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs text-emerald-400 font-semibold">
              <MathView math="w \in \mathbb{R}^{D \times 1}" />
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Vetor coluna de parâmetros/pesos aprendidos pelo modelo para ponderar cada atributo.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs text-amber-400 font-semibold">
              <MathView math="\hat{Y} \in \mathbb{R}^{N \times 1}" />
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Vetor coluna de previsões geradas para todos os <MathView math="N" /> objetos simultaneamente.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-5 space-y-2">
            <h3 className="text-sm font-bold text-blue-300">Visão 1: Por Atributos (Colunas)</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              <MathView math="\hat{Y} = Xw" /> é uma <strong>combinação linear das colunas de X</strong>{' '}
              ponderadas pelos escalares <MathView math="w_j" />. É por isso que toda previsão pertence ao
              subespaço <MathView math="\mathrm{Col}(X)" />!
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="\hat{Y} = w_0 \mathbf{x}_{:,0} + w_1 \mathbf{x}_{:,1} + \dots + w_D \mathbf{x}_{:,D}" />
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-5 space-y-2">
            <h3 className="text-sm font-bold text-purple-300">Visão 2: Por Objetos (Linhas)</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cada previsão individual <MathView math="\hat{y}_i" /> é o <strong>produto escalar</strong> da{' '}
              <em>i</em>-ésima linha <MathView math="X_i" /> pelo vetor de pesos <MathView math="w" />.
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="\hat{y}_i = X_i \cdot w = \sum_{j=0}^{D} X_{ij} w_j" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cenário Ideal N = D e Gauss-Jordan */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          3. Cenário Ideal (N = D) & Método de Gauss-Jordan
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Quando temos exatamente 2 imóveis (<MathView math="N = 2" />) e 2 incógnitas (<MathView math="w_0, w_1" />,
          portanto <MathView math="D = 2" />), a matriz <MathView math="X" /> é quadrada e invertível, permitindo
          zerar o erro (<MathView math="e = \hat{Y} - Y = 0" />) via <MathView math="w^* = X^{-1}Y" />:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <MathView
            block
            math="\begin{bmatrix} 1 & 40 \\ 1 & 100 \end{bmatrix} \begin{bmatrix} w_0 \\ w_1 \end{bmatrix} = \begin{bmatrix} 90000 \\ 150000 \end{bmatrix}"
          />
          <p className="text-xs text-slate-300 leading-relaxed text-center">
            Aplicando eliminação de Gauss-Jordan na matriz aumentada <MathView math="[X \mid I]" />, obtemos a
            inversa exata e multiplicamos por <MathView math="y" />:
          </p>
          <MathView
            block
            math="X^{-1} = \begin{bmatrix} 5/3 & -2/3 \\ -1/60 & 1/60 \end{bmatrix} \implies w^* = X^{-1}y = \begin{bmatrix} 50000 \\ 1000 \end{bmatrix}"
          />
        </div>
      </section>

      {/* 4. Cenário Real N >> D, Projeção Ortogonal e Premissas da Inversa */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          4. Cenário Real (N ≫ D), Ruído, Projeção Ortogonal & Premissas
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Em problemas reais temos muito mais amostras que atributos (<MathView math="N \gg D" />) e ruído
          inerente <MathView math="\epsilon \sim \mathcal{N}(0, \sigma^2)" /> nos dados (<MathView math="Y = Xw + \epsilon" />).
          Como <MathView math="X" /> é retangular, não existe <MathView math="X^{-1}" />. Multiplicamos ambos os
          lados por <MathView math="X^T \in \mathbb{R}^{D \times N}" /> para gerar a matriz quadrada e simétrica{' '}
          <MathView math="X^T X \in \mathbb{R}^{D \times D}" />:
        </p>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 text-center space-y-2">
          <MathView block math="X^T Y = (X^T X)\hat{w} \implies \hat{w} = (X^T X)^{-1} X^T Y" />
          <p className="text-xs text-slate-300">
            <strong>Visão Geométrica:</strong> <MathView math="\hat{Y} = X\hat{w}" /> é a projeção ortogonal de{' '}
            <MathView math="Y" /> em <MathView math="\mathrm{Col}(X)" />; logo o resíduo{' '}
            <MathView math="e = X\hat{w} - Y" /> é ortogonal a todas as colunas de <MathView math="X" />:{' '}
            <MathView math="X^T(X\hat{w} - Y) = 0" />.
          </p>
        </div>

        <Callout type="trap" title="⚠️ Premissas para existir (XᵀX)⁻¹">
          <ul className="space-y-1.5 text-xs">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>
                <MathView math="X \in \mathbb{R}^{N \times D}" /> (entradas reais) e <MathView math="N \ge D" />.
              </span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                <strong>Colunas linearmente independentes:</strong> nenhuma coluna pode ser combinação linear
                das outras (sem colinearidade perfeita).
              </span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                <strong>Núcleo trivial:</strong> <MathView math="\ker(X) = \{\vec{0}\}" />, isto é,{' '}
                <MathView math="Xw = 0 \iff w = 0" />.
              </span>
            </li>
          </ul>
        </Callout>
      </section>

      {/* 5. Interactive Simulator */}
      <section className="space-y-4">
        <VectorProjectionSimulator />
      </section>

      <div className="pt-4 border-t border-slate-800 flex justify-end">
        <Link
          href="/modulos/modelos-lineares"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition"
        >
          <span>Ir para Módulo 2: Modelos Lineares & Otimização</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
