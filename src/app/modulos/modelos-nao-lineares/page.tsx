import React from 'react';
import { Callout } from '@/components/ui/Callout';
import { MathView } from '@/components/ui/MathView';
import { LogisticNewtonSimulator } from '@/components/simulators/LogisticNewtonSimulator';
import { Code2, ArrowRight, Zap, Coins, Scale } from 'lucide-react';
import Link from 'next/link';

export default function NonLinearModelsPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-wider">
          <span>Módulo 4 • Classificação Logística, Odds & Otimização Avançada</span>
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Modelos Não-Lineares em Ciência de Dados
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-4xl">
          Da rigidez da reta à elegância probabilística da função Sigmoide, Odds, Logit, Odds Ratio,
          Verossimilhança de Bernoulli, Log-Likelihood, expansão de Taylor de 2ª ordem e Método de Newton
          guiado pela Matriz Hessiana.
        </p>
      </div>

      {/* 1. Onde a Reta Fracassa */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>1. Onde a Reta Fracassa & A Iluminação do Quarto</span>
        </h2>

        <Callout type="intuition" title="💡 Analogia da Iluminação no Quarto Escuro">
          Se você está em um quarto completamente escuro e acende <strong>1 vela</strong>, o salto de luminosidade é colossal.
          Mas se você já tem <strong>100 velas acesas</strong> e acende a 101ª vela, seus olhos mal notam a diferença.
          A reta linear assume cegamente que a 101ª vela ilumina tanto quanto a primeira. O modelo não-linear captura
          rendimento decrescente e saturação!
        </Callout>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            <h4 className="font-semibold text-rose-300 text-sm">O Absurdo da Reta na Probabilidade</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Como <MathView math="z = w^T x \in (-\infty, +\infty)" />, uma reta pode prever{' '}
              <span className="font-mono text-rose-400">-30%</span> ou <span className="font-mono text-rose-400">140%</span>{' '}
              de risco. Probabilidades binárias (<MathView math="y \in \{0, 1\}" />) exigem saída limitada!
            </p>
          </div>
          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-4">
            <h4 className="font-semibold text-purple-300 text-sm">A Exigência do Intervalo Aberto (0, 1)</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Precisamos de uma função de ligação não-linear que comprima qualquer valor real{' '}
              <MathView math="z = w^T x" /> continuamente em <MathView math="P(x) = \Pr(y=1 \mid x) \in (0, 1)" />.
            </p>
          </div>
        </div>
      </section>

      {/* 2. A Função Sigmoide */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>2. A Função Sigmoide σ(z), Simetria & Derivada</span>
        </h2>

        <div className="rounded-xl border border-purple-500/40 bg-purple-950/30 p-5 text-center space-y-3">
          <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
            Fórmula Canônica e Forma Equivalente
          </div>
          <MathView block math="\sigma(z) = \frac{1}{1 + e^{-z}} = \frac{e^z}{1 + e^z}" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300 pt-2">
            <div className="bg-slate-950/80 rounded-lg p-3 border border-slate-800">
              <strong className="text-purple-300">Propriedade de Simetria:</strong>
              <div className="mt-1">
                <MathView math="1 - \sigma(z) = \sigma(-z)" />
              </div>
            </div>
            <div className="bg-slate-950/80 rounded-lg p-3 border border-slate-800">
              <strong className="text-emerald-300">Limites:</strong>
              <div className="mt-1">
                <MathView math="\sigma(0) = 0{,}5, \quad \lim_{z \to +\infty}\sigma(z)=1, \quad \lim_{z \to -\infty}\sigma(z)=0" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-2">
          <h4 className="text-sm font-semibold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            A Derivada Fechada da Sigmoide
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Pela regra da cadeia sobre <MathView math="(1 + e^{-z})^{-1}" />, sua derivada se expressa em função dela mesma:
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
            <MathView block math="\frac{d\sigma(z)}{dz} = \sigma(z)\,[1 - \sigma(z)]" />
          </div>
        </div>
      </section>

      {/* 3. Odds, Logit e Odds Ratio */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <Scale className="w-6 h-6 text-cyan-400" />
          <span>3. Odds (Chance), Logit (Log-Odds) & Odds Ratio (OR)</span>
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Embora <MathView math="P(x) = \sigma(w^T x)" /> seja não-linear, a regressão logística recupera uma relação
          totalmente linear através da função inversa da sigmoide:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <h4 className="text-sm font-bold text-blue-300">Odds (Chance)</h4>
            <p className="text-xs text-slate-300">
              Razão entre a probabilidade de ocorrer o evento e a de não ocorrer:
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="\text{Odds}(x) = \frac{P(x)}{1 - P(x)} = e^{w^T x} \in (0, +\infty)" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <h4 className="text-sm font-bold text-purple-300">Logit (Log-Odds)</h4>
            <p className="text-xs text-slate-300">
              Logaritmo natural do Odds — restaura a linearidade nos parâmetros <MathView math="w" />:
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="\ln\!\left(\frac{P(x)}{1 - P(x)}\right) = w^T x \in (-\infty, +\infty)" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <h4 className="text-sm font-bold text-emerald-300">Odds Ratio (OR)</h4>
            <p className="text-xs text-slate-300">
              Compara o Odds de dois cenários <MathView math="x^{(a)}" /> e <MathView math="x^{(b)}" />:
            </p>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView math="OR = \frac{\text{Odds}(x^{(a)})}{\text{Odds}(x^{(b)})} = e^{w^T(x^{(a)} - x^{(b)})}" />
            </div>
          </div>
        </div>

        <Callout type="info" title="📘 Interpretação Prática do Peso w₁ via Odds Ratio">
          Ao aumentar a variável <MathView math="x_1" /> em <strong>1 unidade</strong> mantendo as demais constantes,
          o intercepto <MathView math="w_0" /> se cancela na diferença e obtemos{' '}
          <MathView math="OR = e^{w_1}" />. Ou seja, cada +1 unidade em <MathView math="x_1" /> multiplica a chance
          (Odds) do evento por <MathView math="e^{w_1}" />!
        </Callout>
      </section>

      {/* 4. Bernoulli, Exemplo da Moeda & Dedução da Log-Likelihood */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>4. Bernoulli, Exemplo da Moeda & Dedução da Log-Likelihood</span>
        </h2>

        <Callout type="trap" title="⚠️ Por que não usamos MSE com a Sigmoide?">
          Ao inserir a sigmoide não-linear dentro do erro quadrático, a função de custo deixa de ser convexa e ganha
          ondulações com vários mínimos locais falsos. Por isso derivamos o custo a partir da{' '}
          <strong>Máxima Verossimilhança de Bernoulli</strong>.
        </Callout>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-5 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
            <Coins className="w-4 h-4" />
            Exemplo da Moeda (Máxima Verossimilhança)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Para um evento binário <MathView math="y \in \{0, 1\}" /> com probabilidade <MathView math="\lambda" />,
            a distribuição de Bernoulli é <MathView math="B_y[\lambda] = \lambda^y (1 - \lambda)^{1-y}" />.
            Em <strong>17 lançamentos</strong> com <strong>13 caras (y=1)</strong> e <strong>4 coroas (y=0)</strong>,
            qual parâmetro <MathView math="\lambda" /> melhor explica os dados?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
              <div className="text-slate-400">Hipótese <MathView math="\lambda = 0{,}25" /></div>
              <div className="text-rose-400 mt-1">
                <MathView math="0{,}25^{13} \cdot 0{,}75^{4} \approx 4{,}71 \times 10^{-9}" />
              </div>
            </div>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
              <div className="text-slate-400">Hipótese <MathView math="\lambda = 0{,}50" /></div>
              <div className="text-amber-300 mt-1">
                <MathView math="0{,}50^{13} \cdot 0{,}50^{4} \approx 7{,}63 \times 10^{-6}" />
              </div>
            </div>
            <div className="bg-slate-950 rounded-lg p-3 border border-emerald-500/50">
              <div className="text-emerald-300 font-bold">
                Hipótese <MathView math="\lambda = 0{,}75" /> (Máxima!)
              </div>
              <div className="text-emerald-400 mt-1">
                <MathView math="0{,}75^{13} \cdot 0{,}25^{4} \approx 9{,}28 \times 10^{-5}" />
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Para <MathView math="N" /> amostras independentes com <MathView math="\lambda_i = \sigma(w^T x_i)" />,
          aplicamos <MathView math="\ln" /> para evitar <em>underflow</em> numérico e transformar o produtório em somatório:
        </p>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-5 space-y-3 text-center">
          <div className="text-xs text-slate-400">Função de Verossimilhança</div>
          <MathView block math="l(w, X) = \prod_{i=1}^{N} [\sigma(w^T x_i)]^{y_i} [1 - \sigma(w^T x_i)]^{1-y_i}" />
          <div className="text-xs text-slate-400 pt-1">Log-Likelihood (Maximizar)</div>
          <MathView block math="L(w) = \ln l(w, X) = \sum_{i=1}^{N}\left[ y_i w^T x_i - \ln(1 + e^{w^T x_i}) \right]" />
          <div className="text-xs text-purple-300 font-semibold pt-1">
            Negative Log-Likelihood / Binary Cross-Entropy (Minimizar: E(w) = -L(w))
          </div>
          <MathView block math="E(w) = \sum_{i=1}^{N}\left[ \ln(1 + e^{w^T x_i}) - y_i w^T x_i \right] = -\sum_{i=1}^{N}\left[y_i \ln p_i + (1-y_i)\ln(1-p_i)\right]" />
        </div>
      </section>

      {/* 5. A Simetria do Gradiente */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>5. A Simetria do Gradiente: ∇E(w) = Xᵀ(p - y)</span>
        </h2>

        <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-5 text-center space-y-2">
          <MathView block math="\nabla E(w) = \sum_{i=1}^{N} x_i[\sigma(w^T x_i) - y_i] = X^T(p - y)" />
          <div className="text-xs text-slate-300">
            Compare com o Modelo Linear (<MathView math="\nabla E = \frac{2}{N}X^T(\hat{y}-y)" />): a estrutura
            matricial é idêntica!
          </div>
        </div>
      </section>

      {/* 6. Série de Taylor, Matriz Hessiana & Método de Newton */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <span>6. Série de Taylor de 2ª Ordem, Hessiana & Método de Newton</span>
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Diferente da regressão linear, <MathView math="\nabla E(w) = 0" /> não tem solução analítica fechada na
          regressão logística. Além do vetor gradiente (<MathView math="D \times 1" />), calculamos a{' '}
          <strong>Matriz Hessiana</strong> (<MathView math="D \times D" />) para medir a curvatura local:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-center space-y-2">
          <MathView
            block
            math="H(w) = \frac{d^2 E(w)}{dw\,dw^T} = \sum_{i=1}^{N} p_i(1 - p_i)\, x_i x_i^T = X^T R X"
          />
          <p className="text-xs text-slate-400">
            Onde <MathView math="R" /> (chamada de <MathView math="P" /> matricial em algumas notas) é diagonal{' '}
            <MathView math="N \times N" /> com <MathView math="R_{ii} = p_i(1 - p_i)" />.
          </p>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-5 space-y-3">
          <h4 className="text-sm font-bold text-purple-300">
            Dedução via Série de Taylor de 2ª Ordem
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Aproximamos <MathView math="E(w)" /> ao redor do ponto atual <MathView math="w^{[t]}" /> por uma
            parábola quadrática multivariada e igualamos sua derivada a zero para achar o vértice:
          </p>
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 text-center space-y-2">
            <MathView
              block
              math="\hat{E}(w) \approx E(w^{[t]}) + (w - w^{[t]})^T \nabla E(w^{[t]}) + \frac{1}{2}(w - w^{[t]})^T H(w^{[t]})(w - w^{[t]})"
            />
            <MathView
              block
              math="\nabla E(w^{[t]}) + H(w^{[t]})(w^{[t+1]} - w^{[t]}) = 0 \implies w^{[t+1]} = w^{[t]} - \lambda [H(w^{[t]})]^{-1}\nabla E(w^{[t]})"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-4 space-y-2">
            <h4 className="text-sm font-semibold text-blue-300">Newton no Modelo Linear (Pág. 19)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Como <MathView math="H = \frac{2}{N}X^T X" /> é <strong>constante</strong> (não depende de{' '}
              <MathView math="w" />), usando <MathView math="\lambda = 1" /> o Método de Newton converge em{' '}
              <strong>apenas 1 iteração</strong>, devolvendo exatamente a Equação Normal{' '}
              <MathView math="\hat{w} = (X^TX)^{-1}X^TY" />!
            </p>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-4 space-y-2">
            <h4 className="text-sm font-semibold text-purple-300">Newton na Regressão Logística</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Como <MathView math="H(w^{[t]}) = X^T R^{[t]} X" /> depende de <MathView math="p_i^{[t]}" />, a
              curvatura muda a cada passo: executa múltiplas iterações{' '}
              <MathView math="w^{[t+1]} = w^{[t]} - \lambda(X^T R^{[t]} X)^{-1} X^T(p^{[t]}-y)" />, convergindo
              em cerca de 5 passos!
            </p>
          </div>
        </div>
      </section>

      {/* Simulador Interativo */}
      <section className="space-y-4">
        <LogisticNewtonSimulator />
      </section>

      {/* 7. Implementação em Python Puro */}
      <section className="space-y-4 pt-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <Code2 className="w-6 h-6 text-purple-400" />
          <span>7. Gradiente vs. Newton-Raphson em Python Puro</span>
        </h2>

        <Callout type="trap" title="⚠️ Por que regularizar dados linearmente separáveis?">
          Quando as duas classes são perfeitamente separáveis (como nos 2 pacientes abaixo), a máxima
          verossimilhança pura empurra <MathView math="\|w\| \to \infty" /> para atingir{' '}
          <MathView math="p \to 1" /> e <MathView math="p \to 0" /> exatos. Somar uma pequena penalidade L2 (
          <MathView math="\alpha I" /> na Hessiana e <MathView math="\alpha w" /> no gradiente) mantém a
          solução finita e a Hessiana sempre invertível!
        </Callout>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
            <div className="text-blue-400 font-sans font-semibold mb-2">
              1ª Ordem: Gradiente Descendente
            </div>
            <pre>{`import math

X = [[1.0, 2.0], [1.0, -1.0]]
y = [1.0, 0.0]

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-z))

w = [0.0, 0.0]
lam = 0.5
for step in range(1, 6):
    p = [sigmoid(w[0] * xi[0] + w[1] * xi[1]) for xi in X]
    g0 = sum(xi[0] * (pi - yi) for xi, pi, yi in zip(X, p, y))
    g1 = sum(xi[1] * (pi - yi) for xi, pi, yi in zip(X, p, y))
    w[0] -= lam * g0
    w[1] -= lam * g1
    print(f"GD {step} | w={[round(v, 3) for v in w]} | p={[round(v, 3) for v in p]}")`}</pre>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-slate-900/90 p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
            <div className="text-purple-400 font-sans font-semibold mb-2">
              2ª Ordem: Newton-Raphson (com L2 α = 0.01)
            </div>
            <pre>{`import math

X = [[1.0, 2.0], [1.0, -1.0]]
y = [1.0, 0.0]
sigmoid = lambda z: 1.0 / (1.0 + math.exp(-z))

w, lam, alpha = [0.0, 0.0], 1.0, 0.01
for step in range(1, 6):
    p = [sigmoid(w[0] * xi[0] + w[1] * xi[1]) for xi in X]
    g0 = sum(xi[0] * (pi - yi) for xi, pi, yi in zip(X, p, y)) + alpha * w[0]
    g1 = sum(xi[1] * (pi - yi) for xi, pi, yi in zip(X, p, y)) + alpha * w[1]
    r = [pi * (1.0 - pi) for pi in p]
    h00 = sum(ri * xi[0] * xi[0] for ri, xi in zip(r, X)) + alpha
    h01 = sum(ri * xi[0] * xi[1] for ri, xi in zip(r, X))
    h11 = sum(ri * xi[1] * xi[1] for ri, xi in zip(r, X)) + alpha
    det = h00 * h11 - h01 * h01
    w[0] -= lam * (h11 * g0 - h01 * g1) / det
    w[1] -= lam * (h00 * g1 - h01 * g0) / det
    print(f"Newton {step} | w={[round(v, 3) for v in w]} | p={[round(v, 3) for v in p]}")`}</pre>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center border-t border-slate-800 pt-6">
        <Link
          href="/modulos/metodos-estatisticos"
          className="text-xs text-slate-400 hover:text-white transition"
        >
          ← Módulo 3: Métodos Estatísticos & Bootstrap
        </Link>
        <Link
          href="/modulos/avaliacao-classificacao"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-cyan-600/20 hover:bg-cyan-500 transition"
        >
          <span>Avançar para Módulo 5: Avaliação & Curva ROC</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
