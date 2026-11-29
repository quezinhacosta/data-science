import Link from 'next/link';
import {
  LineChart,
  GitCommit,
  Layers,
  BarChart2,
  Library,
  ArrowRight,
  Sparkles,
  Compass,
  Target,
  Sigma,
  Binary,
  Calculator,
  Network,
} from 'lucide-react';
import { MathView } from '@/components/ui/MathView';

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-blue-950/40 via-slate-900 to-slate-950 p-8 md:p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 text-xs font-semibold text-blue-400">
            <Sparkles className="w-3.5 h-3.5" />
            Inspirado no Método Prático &quot;MIPS Sem Medo&quot;
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Ciência de Dados{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Sem Medo
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            Uma jornada visual, interativa e matematicamente rigorosa: da eliminação de Gauss-Jordan e
            projeção ortogonal até a estatística inferencial com Bootstrap, regressão logística, otimização
            por Newton-Raphson e avaliação por Curva ROC/AUC.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/modulos/fundamentos-vetoriais"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition"
            >
              <Layers className="w-4 h-4" />
              <span>Começar pelo Módulo 1</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/modulos/modelos-lineares"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition"
            >
              <LineChart className="w-4 h-4 text-emerald-400" />
              <span>Laboratório Linear</span>
            </Link>

            <Link
              href="/modulos/modelos-nao-lineares"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition"
            >
              <GitCommit className="w-4 h-4 text-purple-400" />
              <span>Modelos Não-Lineares</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3 Pillars Didactic Framework */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 font-bold text-lg">
            💡
          </div>
          <h3 className="text-base font-bold text-white mb-2">1. Intuição Visual Primeiro</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Analogias do mundo real (preço de apartamentos, velas num quarto escuro e lançamentos de moeda)
            para construir o entendimento intuitivo antes de qualquer fórmula.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4 font-bold text-lg">
            📐
          </div>
          <h3 className="text-base font-bold text-white mb-2">2. Matemática Exata & Rigor</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Dedução analítica passo a passo: de Gauss-Jordan e Equação Normal até a Integral Gaussiana,
            Log-Likelihood e expansão de Taylor de 2ª ordem com a Matriz Hessiana.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 font-bold text-lg">
            🎮
          </div>
          <h3 className="text-base font-bold text-white mb-2">3. Simuladores Interativos</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Manipule hiperparâmetros em tempo real, compare normalização de dados, simule Bootstrap,
            corra Gradiente vs. Newton-Raphson e explore limiares na Curva ROC.
          </p>
        </div>
      </div>

      {/* Central Problem Formulation + 4 Disciplines Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Target className="w-4 h-4" />
            <span>O Problema Central da Disciplina</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Dado um conjunto de <strong className="text-white">N objetos (amostras)</strong> descritos por{' '}
            <strong className="text-white">D atributos (características)</strong>, queremos encontrar um vetor de
            pesos <MathView math="w" className="text-blue-300" /> que capture a importância de cada atributo para
            prever uma resposta real ou probabilística <MathView math="y" className="text-emerald-300" />.
          </p>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-center">
            <MathView
              block
              math="X \in \mathbb{R}^{N \times D}, \quad w \in \mathbb{R}^{D \times 1} \implies \hat{Y} = Xw \in \mathbb{R}^{N \times 1}"
            />
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Nos modelos lineares, <MathView math="\hat{Y} = Xw" /> estima valores contínuos; nos não lineares,
            aplicamos a sigmoide <MathView math="p = \sigma(Xw)" /> para modelar probabilidades em{' '}
            <MathView math="(0, 1)" />.
          </p>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Sigma className="w-4 h-4" />
            <span>Os 4 Pilares Fundamentais & Mapa Conceitual</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-blue-500/20 bg-blue-950/20 p-3">
              <div className="text-xs font-bold text-blue-300">1. Álgebra Linear</div>
              <p className="text-[11px] text-slate-400 mt-1">
                Vetores, matrizes, Gauss-Jordan, subespaço <MathView math="\mathrm{Col}(X)" /> e projeção ortogonal.
              </p>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-3">
              <div className="text-xs font-bold text-amber-300">2. Estatística</div>
              <p className="text-[11px] text-slate-400 mt-1">
                Esperança, variância, erro padrão, intervalos de confiança e Bootstrap.
              </p>
            </div>
            <div className="rounded-xl border border-purple-500/20 bg-purple-950/20 p-3">
              <div className="text-xs font-bold text-purple-300">3. Probabilidade</div>
              <p className="text-[11px] text-slate-400 mt-1">
                Distribuição Normal, Bernoulli, verossimilhança e testes de hipótese.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-3">
              <div className="text-xs font-bold text-emerald-300">4. Métodos Numéricos</div>
              <p className="text-[11px] text-slate-400 mt-1">
                Erros, derivadas matriciais, Gradiente Descendente e Método de Newton.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-cyan-400" />
              <span>Mapa Conceitual da Ciência de Dados</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] text-slate-400">
              <div className="flex items-start gap-2">
                <Binary className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-200">Matemática Discreta:</strong> grafos, combinatória e lógica.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Calculator className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-200">Matemática Contínua:</strong> derivadas, integrais, álgebra
                  linear e otimização.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <BarChart2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-200">Probabilidade & Estatística:</strong> incerteza, testes de
                  hipótese e intervalos de confiança.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <GitCommit className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-200">Machine Learning:</strong> regressão, classificação,
                  clustering e redes neurais.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Roadmap Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Compass className="w-5 h-5 text-blue-400" />
          Módulos de Estudo da Disciplina
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Module 1 */}
          <Link
            href="/modulos/fundamentos-vetoriais"
            className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:border-slate-700 hover:bg-slate-900/80 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                Módulo 1
              </span>
              <Layers className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition">
              Fundamentos Vetoriais & Álgebra
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Produto escalar, visões de <MathView math="Xw" />, eliminação de Gauss-Jordan (<MathView math="N=D" />),
              projeção ortogonal em <MathView math="\mathrm{Col}(X)" /> e premissas da inversa.
            </p>
          </Link>

          {/* Module 2 */}
          <Link
            href="/modulos/modelos-lineares"
            className="group rounded-2xl border border-blue-500/40 bg-blue-950/20 p-6 hover:border-blue-400 transition shadow-lg shadow-blue-950/40"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Módulo 2 • Laboratório
              </span>
              <LineChart className="w-5 h-5 text-blue-400 group-hover:scale-110 transition" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition">
              Modelos Lineares & Otimização
            </h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Derivação matricial do MSE, Equação Normal, Gradiente Descendente 1D/2D, Normalização
              (Min-Max/Z-Score), PLA, Overfitting e Regularização.
            </p>
          </Link>

          {/* Module 3 */}
          <Link
            href="/modulos/metodos-estatisticos"
            className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:border-slate-700 hover:bg-slate-900/80 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                Módulo 3
              </span>
              <BarChart2 className="w-5 h-5 text-slate-500 group-hover:text-amber-400 transition" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
              Métodos Estatísticos & Bootstrap
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Esperança, variância, erro padrão, Integral Gaussiana, Normal, Z-score, CDF/PPF, Intervalos de
              Confiança e simulador de Bootstrap.
            </p>
          </Link>

          {/* Module 4 */}
          <Link
            href="/modulos/modelos-nao-lineares"
            className="group rounded-2xl border border-purple-500/30 bg-purple-950/20 p-6 hover:border-purple-400 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                Módulo 4
              </span>
              <GitCommit className="w-5 h-5 text-purple-400 group-hover:scale-110 transition" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition">
              Modelos Não-Lineares & Newton
            </h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Sigmoide, Odds/Logit/OR, Bernoulli e Log-Likelihood, Série de Taylor de 2ª ordem, Matriz
              Hessiana e simulador Gradiente vs. Newton-Raphson.
            </p>
          </Link>

          {/* Module 5 */}
          <Link
            href="/modulos/avaliacao-classificacao"
            className="group rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-6 hover:border-cyan-400 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                Módulo 5
              </span>
              <Target className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
              Avaliação de Classificadores
            </h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Limiar de corte, Matriz de Confusão, Acurácia, Recall (TPR), Precisão (PPV), Especificidade,
              F1-Score e simulador interativo de Curva ROC/AUC.
            </p>
          </Link>

          {/* Module 6 */}
          <Link
            href="/modulos/biblioteca"
            className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:border-slate-700 hover:bg-slate-900/80 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full border border-slate-700">
                Módulo 6
              </span>
              <Library className="w-5 h-5 text-slate-500 group-hover:text-slate-300 transition" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-slate-200 transition">
              Biblioteca & Acervo
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Caderno completo da disciplina (20 páginas), manuais autorais e livros de referência de Strang,
              Devore e Joel Grus.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
