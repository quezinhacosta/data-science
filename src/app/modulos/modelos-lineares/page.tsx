import React from 'react';
import { GradientDescentSimulator } from '@/components/simulators/GradientDescentSimulator';
import { OverfittingRegularizationSimulator } from '@/components/simulators/OverfittingRegularizationSimulator';
import { Callout } from '@/components/ui/Callout';
import { MathView } from '@/components/ui/MathView';
import { Code2, ArrowRight, Scale, ShieldCheck, Layers } from 'lucide-react';
import Link from 'next/link';

export default function LinearModelsPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
          <span>Módulo 2 • Cálculo Multivariado, Otimização & Regularização</span>
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Modelos Lineares em Ciência de Dados
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-4xl">
          Da equação fundamental da reta <MathView math="y = w_0 + w_1 x" /> ao formalismo matricial,
          regras de derivação vetorial, Erro Médio Quadrático (MSE), Equação Normal, Gradiente Descendente,
          normalização de dados, comparação com o PLA e regularização contra overfitting.
        </p>
      </div>

      {/* 1. Intuição dos Apartamentos */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>1. A Grande Ideia & O Exemplo dos Apartamentos</span>
        </h2>

        <Callout type="intuition" title="💡 Intuição do Mundo Real">
          Em Ciência de Dados, queremos prever uma resposta contínua (como o preço de venda de um imóvel) com base em suas
          características (como área privativa). O modelo linear assume que o resultado final é uma soma ponderada de
          cada atributo multiplicado pelo seu peso de importância.
        </Callout>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
            <h4 className="font-semibold text-blue-400 text-sm">Apartamento 1</h4>
            <p className="text-xs text-slate-300 mt-1">
              Área de <strong className="text-white">40 m²</strong> vendido por{' '}
              <strong className="text-emerald-400">R$ 90.000</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
            <h4 className="font-semibold text-blue-400 text-sm">Apartamento 2</h4>
            <p className="text-xs text-slate-300 mt-1">
              Área de <strong className="text-white">100 m²</strong> vendido por{' '}
              <strong className="text-emerald-400">R$ 150.000</strong>.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Na função afim <MathView math="y = w_0 + w_1 x" />, <MathView math="w_0" /> (ou <MathView math="b" />) é o
          valor base/intercepto e <MathView math="w_1" /> (ou <MathView math="a" />) é o preço por m²:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-center">
          <MathView
            block
            math="\begin{cases} 90000 = w_0 + 40 w_1 \\ 150000 = w_0 + 100 w_1 \end{cases} \implies w_1 = 1000\text{ R\$/m}^2, \quad w_0 = 50000\text{ R\$}"
          />
        </div>
      </section>

      {/* 2. O Dilema do Mundo Real: N >> D e Norma Euclidiana */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>2. O Dilema N ≫ D & O Erro Médio Quadrático (MSE)</span>
        </h2>

        <Callout type="trap" title="⚠️ Por que não existe X⁻¹ no cenário real?">
          No mundo real temos <strong className="text-white">N ≫ D</strong> (ex.: 10.000 imóveis e 10 atributos),
          tornando <MathView math="X \in \mathbb{R}^{N \times D}" /> retangular, além de existir ruído{' '}
          <MathView math="\epsilon \sim \mathcal{N}(0, \sigma^2)" />. Como somar erros simples (<MathView math="e = \hat{Y} - Y" />)
          faz positivos e negativos se cancelarem, aplicamos a <strong>Norma Euclidiana ao quadrado</strong> e tiramos a média:
        </Callout>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-center space-y-2">
          <MathView
            block
            math="E(w) = \frac{1}{N}\sum_{i=1}^{N} e_i^2 = \frac{1}{N} e^T e = \frac{1}{N}\|Xw - Y\|_2^2"
          />
          <ul className="text-xs text-slate-300 space-y-1 text-left max-w-2xl mx-auto pt-2 list-disc list-inside">
            <li>
              <strong className="text-white">Positividade:</strong> impede cancelamento de erros opostos.
            </li>
            <li>
              <strong className="text-white">Punição Quadrática:</strong> grandes desvios recebem penalidade muito maior.
            </li>
            <li>
              <strong className="text-white">Convexidade:</strong> forma um paraboloide suave (&quot;tigela&quot;) com mínimo global único.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. Regras de Derivação Matricial, Gradiente Explícito e Equação Normal */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>3. Regras de Derivação Matricial, Gradiente & Equação Normal</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <h4 className="text-sm font-semibold text-blue-300">Regra 1: Função Linear</h4>
            <p className="text-xs text-slate-300">
              Para <MathView math="f(x) = Ax" /> (com <MathView math="A" /> constante/simétrica), a derivada vetorial é:
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="\frac{df(x)}{dx} = A" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <h4 className="text-sm font-semibold text-emerald-300">Regra 2: Forma Quadrática</h4>
            <p className="text-xs text-slate-300">
              Expandindo <MathView math="f(x) = x^T A x = \sum_i \sum_j a_{ij} x_i x_j" /> (com <MathView math="A = A^T" />) e
              derivando parcialmente cada componente:
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="\frac{df(x)}{dx} = 2Ax \quad (\text{ou } 2x^T A)" />
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Expandindo <MathView math="E(w) = \frac{1}{N}(Xw - Y)^T(Xw - Y)" /> e aplicando as duas regras acima em
          relação a <MathView math="w^T" />:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3 text-center">
          <MathView block math="E(w) = \frac{1}{N}\left( w^T X^T X w - 2w^T X^T Y + Y^T Y \right)" />
          <MathView block math="\nabla E(w) = \frac{dE(w)}{dw^T} = \frac{2}{N}\left(X^T X w - X^T Y\right)" />
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 text-center space-y-2">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            Igualando o Gradiente a Zero (∇E(ŵ) = 0)
          </div>
          <MathView block math="\frac{2}{N}(X^T X \hat{w} - X^T Y) = 0 \implies \hat{w} = (X^T X)^{-1} X^T Y" />
        </div>
      </section>

      {/* 4. Gradiente Descendente, Normalização e Comparação com PLA */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>4. Gradiente Descendente, Normalização & Comparação com o PLA</span>
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Inverter <MathView math="X^T X" /> tem complexidade <MathView math="\mathcal{O}(D^3)" /> e estoura memória
          em Big Data. Por isso, caminhamos iterativamente na direção oposta ao gradiente:
        </p>

        <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-4 text-center space-y-1">
          <MathView block math="w^{[t+1]} = w^{[t]} - \lambda \, \nabla E(w^{[t]})" />
          <p className="text-[11px] text-slate-400">
            Nota de notação: o caderno da disciplina usa <MathView math="\lambda" /> para a taxa de aprendizagem
            (Learning Rate), equivalente a <MathView math="\eta" /> exibido no simulador abaixo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-5 space-y-3">
            <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Scale className="w-4 h-4" />
              Por que Normalizar os Dados antes do Treino?
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Quando atributos têm escalas muito diferentes (ex.: área em m² vs. número de quartos), a tigela
              do MSE fica <strong>alongada/elíptica</strong>, fazendo o gradiente ziguezaguear e demorar para convergir.
            </p>
            <div className="space-y-2 bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400">Normalização Min-Max [0, 1]</div>
              <MathView math="x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}}" />
              <div className="text-[11px] text-slate-400 pt-1">Padronização Z-Score (μ=0, σ=1)</div>
              <MathView math="x' = \frac{x - \mu}{\sigma}" />
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-purple-950/15 p-5 space-y-3">
            <h4 className="text-sm font-bold text-purple-300 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Gradiente Descendente vs. PLA (Perceptron)
            </h4>
            <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                <strong className="text-blue-300">Gradiente Descendente (Regressão):</strong> calcula o erro em todo o
                conjunto (<em>batch</em>) e ajusta <MathView math="w" /> suavemente proporcional ao gradiente do MSE
                para prever números contínuos.
              </p>
              <p>
                <strong className="text-purple-300">PLA (Perceptron Learning Algorithm):</strong> focado em
                classificação linear binária (<MathView math="\{-1, +1\}" />), atualiza os pesos{' '}
                <strong>bruscamente a cada erro individual</strong> (<MathView math="w \leftarrow w + y_i x_i" />),
                só convergindo se os dados forem linearmente separáveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SIMULADOR INTERATIVO */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
            Laboratório Prático
          </span>
          <h2 className="text-2xl font-bold text-white">
            5. Experimente no Simulador Interativo
          </h2>
        </div>

        <GradientDescentSimulator />
      </section>

      {/* 6. Overfitting, Validação e Regularização */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <ShieldCheck className="w-6 h-6 text-cyan-400" />
          <span>6. Overfitting, Validação & Regularização</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4">
            <h4 className="text-sm font-bold text-amber-300">Subajuste (Underfitting)</h4>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Modelo simples demais para capturar o padrão real. Erro alto tanto no treino quanto na validação
              (alto viés).
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4">
            <h4 className="text-sm font-bold text-emerald-300">Ajuste Ideal (Fitted)</h4>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Captura a tendência verdadeira sem memorizar o ruído <MathView math="\epsilon" />. Generaliza bem em
              dados inéditos.
            </p>
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-4">
            <h4 className="text-sm font-bold text-rose-300">Sobreajuste (Overfitting)</h4>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              O modelo decora o ruído do treino: erro próximo de zero em <MathView math="X_{\text{train}}" />, mas
              erro alto em dados novos.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-5 space-y-3 text-center">
          <p className="text-xs text-slate-300">
            Para evitar o overfitting, dividimos os dados em <strong>Treino (<MathView math="X_{\text{train}}" />)</strong> e{' '}
            <strong>Validação (<MathView math="X_{\text{val}}" />)</strong> e adicionamos um termo de penalidade{' '}
            <MathView math="\Omega(w)" /> que impede os pesos de crescerem descontroladamente:
          </p>
          <MathView block math="E_{\text{total}}(w) = E_{\text{train}}(w) + \Omega(w)" />
          <div className="text-xs text-slate-400">
            Exemplos clássicos: Regularização L2 / Ridge (<MathView math="\Omega(w) = \alpha \|w\|_2^2" />) e L1 /
            Lasso (<MathView math="\Omega(w) = \alpha \|w\|_1" />).
          </div>
        </div>

        <OverfittingRegularizationSimulator />
      </section>

      {/* 7. Código em Python Puro */}
      <section className="space-y-4 pt-2">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <Code2 className="w-6 h-6 text-emerald-400" />
          <span>7. Implementação em Python Puro (Estilo Joel Grus)</span>
        </h2>

        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
          <pre>{`# Dados dos apartamentos do manual
X = [1.0, 2.0, 3.0]  # Áreas (dezenas de m²)
y = [2.0, 3.0, 5.0]  # Preços (dezenas de milhares R$)

# Hiperparâmetros
learning_rate = 0.11
w0 = 1 / 3           # Viés ótimo fixado
w1 = 0.20            # Ponto de partida

print("--- Otimização via Gradiente Descendente ---")
for step in range(1, 11):
    N = len(X)
    # 1. Previsão e Erro
    predictions = [w0 + w1 * xi for xi in X]
    errors = [pred - yi for pred, yi in zip(predictions, y)]
    
    # 2. Custo MSE
    mse = sum(err ** 2 for err in errors) / N
    
    # 3. Gradiente dE / dw1 = (2/N) * sum(xi * erro)
    grad_w1 = (2 / N) * sum(xi * err for xi, err in zip(X, errors))
    
    # 4. Atualização do Peso
    w1 = w1 - learning_rate * grad_w1
    
    print(f"Passo {step:02d} | w1: {w1:.4f} | Gradiente: {grad_w1:+.4f} | MSE: {mse:.4f}")

print(f"\\nPeso final w1: {w1:.4f} (Valor exato analítico: 1.5000)")`}</pre>
        </div>
      </section>

      {/* Navigation to Next Module */}
      <div className="flex justify-between items-center border-t border-slate-800 pt-6">
        <Link
          href="/modulos/fundamentos-vetoriais"
          className="text-xs text-slate-400 hover:text-white transition"
        >
          ← Módulo 1: Fundamentos Vetoriais
        </Link>
        <Link
          href="/modulos/metodos-estatisticos"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-amber-600/20 hover:bg-amber-500 transition"
        >
          <span>Avançar para Módulo 3: Métodos Estatísticos & Bootstrap</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
