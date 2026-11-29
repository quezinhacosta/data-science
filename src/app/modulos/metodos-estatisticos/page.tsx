import React from 'react';
import { Callout } from '@/components/ui/Callout';
import { MathView } from '@/components/ui/MathView';
import { StatisticalBootstrapSimulator } from '@/components/simulators/StatisticalBootstrapSimulator';
import { BarChart2, ArrowRight, Sigma, Code2 } from 'lucide-react';
import Link from 'next/link';

export default function StatisticalMethodsPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
          <span>Módulo 3 • Probabilidade, Estatística Inferencial & Bootstrap</span>
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <BarChart2 className="w-8 h-8 text-amber-400" />
          Métodos Estatísticos & Incerteza
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-4xl">
          Do modelo determinístico ao estocástico: esperança e variância, erro padrão da média, dedução da
          Integral Gaussiana, Distribuição Normal, Z-score, CDF/PPF, Intervalos de Confiança e reamostragem
          computacional com Bootstrap.
        </p>
      </div>

      {/* 1. Modelo Estocástico */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          1. Do Modelo Determinístico ao Estocástico
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed">
          Nos módulos anteriores trabalhamos com a previsão determinística <MathView math="\hat{y} = Xw" />.
          A estatística reconhece que dados reais possuem ruído aleatório inevitável <MathView math="\epsilon" />,
          transformando o modelo em estocástico:
        </p>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5 text-center space-y-2">
          <MathView block math="y = Xw + \epsilon, \qquad \epsilon \sim \mathcal{N}(0, \sigma^2)" />
          <p className="text-xs text-slate-400">
            Assumimos que o ruído <MathView math="\epsilon" /> segue uma distribuição Normal com média zero e variância constante <MathView math="\sigma^2" />.
          </p>
        </div>
      </section>

      {/* 2. Esperança, Variância e Erro Padrão */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          2. Esperança E[X], Variância V[X] & Erro Padrão da Média
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
            <h3 className="text-sm font-bold text-blue-300">Esperança (Média Teórica)</h3>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center space-y-1">
              <div className="text-[11px] text-slate-400">Caso Discreto vs. Contínuo</div>
              <MathView
                block
                math="E[X] = \sum x_i P(x_i) \quad \text{ou} \quad \int_{-\infty}^{+\infty} x\,p(x)\,dx"
              />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Exemplo do caderno:</strong> para <MathView math="x^T = [7, 10, 8, 8, 7]" />, temos{' '}
              <MathView math="P(7) = \frac{2}{5}" />, <MathView math="P(8) = \frac{2}{5}" /> e{' '}
              <MathView math="P(10) = \frac{1}{5}" />, resultando em:
            </p>
            <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-800 text-center">
              <MathView math="\bar{x} = 7\cdot\frac{2}{5} + 8\cdot\frac{2}{5} + 10\cdot\frac{1}{5} = 8" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
            <h3 className="text-sm font-bold text-emerald-300">Variância & Erro Padrão</h3>
            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 text-center">
              <MathView block math="V[X] = \sigma_x^2 = E[(X - \mu_x)^2] = E[X^2] - (E[X])^2" />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Usando <MathView math="V[aX] = a^2 V[X]" /> e <MathView math="V[X_1 + X_2] = V[X_1] + V[X_2]" />{' '}
              (para variáveis independentes), a variância da média amostral{' '}
              <MathView math="\bar{X} = \frac{1}{N}\sum_{i=1}^N X_i" /> cai com <MathView math="N" />:
            </p>
            <div className="bg-slate-950 rounded-lg p-2.5 border border-slate-800 text-center">
              <MathView math="V[\bar{X}] = \frac{V[X]}{N} \implies SE = \frac{\sigma}{\sqrt{N}}" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Distribuição Normal e Integral Gaussiana */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          3. Distribuição Normal & Dedução da Integral Gaussiana
        </h2>

        <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-5 text-center space-y-2">
          <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
            Função de Densidade de Probabilidade (PDF) da Normal
          </div>
          <MathView
            block
            math="P(x) = \frac{1}{\sqrt{2\pi}\,\sigma} \exp\left(-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2\right)"
          />
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
            <Sigma className="w-4 h-4" />
            Por que aparece √π na constante de normalização? (Integral Gaussiana)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Para que a área total sob <MathView math="e^{-x^2}" /> seja conhecida e possamos normalizar a PDF para
            somar 1, elevamos a integral ao quadrado e mudamos para coordenadas polares{' '}
            (<MathView math="x = r\cos\theta,\; y = r\sin\theta" /> com Jacobiano <MathView math="dA = r\,dr\,d\theta" />):
          </p>
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 text-center space-y-2">
            <MathView
              block
              math="I = \int_{-\infty}^{+\infty} e^{-x^2}\,dx \implies I^2 = \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} e^{-(x^2+y^2)}\,dx\,dy"
            />
            <MathView
              block
              math="I^2 = \int_0^{2\pi}\int_0^{+\infty} e^{-r^2}\, r\,dr\,d\theta = 2\pi \left[-\frac{1}{2}e^{-r^2}\right]_0^{\infty} = \pi \implies I = \sqrt{\pi}"
            />
          </div>
        </div>

        <Callout type="info" title="📘 Teorema Central do Limite (TCL)">
          Mesmo quando a variável original <MathView math="X" /> não segue uma Normal, a média amostral{' '}
          <MathView math="\bar{X} = \frac{1}{N}\sum_{i=1}^N X_i" /> (de amostras i.i.d. com média{' '}
          <MathView math="\mu" /> e variância finita <MathView math="\sigma^2" />) converge em distribuição para{' '}
          <MathView math="\mathcal{N}(\mu, \sigma^2 / N)" /> conforme <MathView math="N" /> cresce — justificando o
          uso do Z-score e de intervalos de confiança baseados na Normal!
        </Callout>
      </section>

      {/* 4. Z-Score, CDF, PPF e Intervalos de Confiança */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          4. Z-Score, CDF, PPF & Intervalos de Confiança (IC)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h4 className="text-sm font-bold text-blue-300">Padronização (Z-Score)</h4>
            <p className="text-xs text-slate-300">
              Converte qualquer <MathView math="X \sim \mathcal{N}(\mu, \sigma^2)" /> na Normal Padrão{' '}
              <MathView math="Z \sim \mathcal{N}(0, 1)" />:
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <MathView math="z = \frac{x - \mu_x}{\sigma_x}" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h4 className="text-sm font-bold text-emerald-300">CDF F(x) vs. PPF F⁻¹(q)</h4>
            <p className="text-xs text-slate-300">
              A CDF calcula a probabilidade acumulada <MathView math="F(x) = \Pr(X \le x)" />. Sua inversa, a{' '}
              <strong>PPF</strong> (<code>stats.norm.ppf</code>), devolve o valor crítico:
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <MathView math="F^{-1}(0{,}975) \approx 1{,}96" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-300">Intervalo de Confiança</h4>
            <p className="text-xs text-slate-300">
              Para confiança <MathView math="1 - \alpha" /> (ex.: 95%, <MathView math="\alpha = 0{,}05" />):
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <MathView math="LB, UB = \mu_x \mp \sigma_x \cdot z_{1-\alpha/2}" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Método Bootstrap */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">
          5. Método Bootstrap (Reamostragem Computacional)
        </h2>

        <Callout type="intuition" title="💡 Universos Paralelos a partir da Amostra">
          No mundo real, nunca temos a população inteira, apenas uma amostra de tamanho <MathView math="N" />.
          O <strong>Bootstrap</strong> sorteia <MathView math="N" /> elementos da própria amostra{' '}
          <em>com reposição</em> <MathView math="B" /> vezes (ex.: <MathView math="B = 1000" />) para construir
          a distribuição empírica da incerteza sem depender de suposições rígidas sobre a população.
        </Callout>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <ol className="text-xs text-slate-300 space-y-2 list-decimal list-inside">
            <li>
              Para cada iteração <MathView math="b = 1, \dots, B" />, sorteie <MathView math="N" /> elementos com
              reposição gerando a amostra sintética <MathView math="X_b^*" /> e calcule a métrica{' '}
              <MathView math="\theta_b = \theta(X_b^*)" />.
            </li>
            <li>
              Calcule a média das estimativas <MathView math="\bar{\theta} = \frac{1}{B}\sum_{b=1}^B \theta_b" />{' '}
              e o desvio padrão do Bootstrap:
            </li>
          </ol>
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 text-center">
            <MathView
              block
              math="\sigma_{\bar{\theta}} = \sqrt{\frac{1}{B}\sum_{b=1}^{B} (\theta_b - \bar{\theta})^2} \qquad \Longrightarrow \qquad IC = \left[\bar{\theta} - z\sigma_{\bar{\theta}},\; \bar{\theta} + z\sigma_{\bar{\theta}}\right]"
            />
          </div>
        </div>

        {/* Simulador Interativo */}
        <StatisticalBootstrapSimulator />
      </section>

      {/* 6. Código em Python Puro */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
          <Code2 className="w-6 h-6 text-amber-400" />
          <span>6. Bootstrap & Intervalo de Confiança em Python Puro</span>
        </h2>

        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
          <pre>{`import random, math

# Amostra do caderno: x^T = [7, 10, 8, 8, 7]
amostra = [7, 10, 8, 8, 7]
N = len(amostra)
B = 1000  # Universos paralelos

medias_boot = []
for _ in range(B):
    reamostra = [random.choice(amostra) for _ in range(N)]
    medias_boot.append(sum(reamostra) / N)

theta_bar = sum(medias_boot) / B
sigma_boot = math.sqrt(sum((t - theta_bar) ** 2 for t in medias_boot) / B)
z_95 = 1.96  # stats.norm.ppf(0.975)

lb = theta_bar - z_95 * sigma_boot
ub = theta_bar + z_95 * sigma_boot
print(f"Média Bootstrap: {theta_bar:.3f} | Erro Padrão: {sigma_boot:.3f} | IC 95%: [{lb:.3f}, {ub:.3f}]")`}</pre>
        </div>
      </section>

      <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
        <Link
          href="/modulos/modelos-lineares"
          className="text-xs text-slate-400 hover:text-white transition"
        >
          ← Módulo 2: Modelos Lineares
        </Link>
        <Link
          href="/modulos/modelos-nao-lineares"
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-purple-500 transition"
        >
          <span>Ir para Módulo 4: Modelos Não-Lineares</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
