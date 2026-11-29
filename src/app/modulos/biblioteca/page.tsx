import React from 'react';
import { FileText, Library, ArrowRight, Compass, Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function LibraryPage() {
  const notebookMap = [
    {
      section: '1. Aula Introdutória e Formulação do Problema (Págs. 1, 11, 13)',
      topics: '4 Pilares, Mapa Conceitual, Apartamentos e Gauss-Jordan (N = D)',
      href: '/',
      moduleLabel: 'Visão Geral & Módulo 1',
    },
    {
      section: '2. Álgebra Linear e Equação Normal (Págs. 2, 5, 6)',
      topics: 'Produto escalar, visões de Xw, ruído, projeção em Col(X) e premissas da inversa',
      href: '/modulos/fundamentos-vetoriais',
      moduleLabel: 'Módulo 1',
    },
    {
      section: '3. Cálculo Multivariado, MSE, GD e Regularização (Págs. 3, 4, 5, 12, 13)',
      topics: 'Derivadas matriciais, GD 1D/2D, Normalização, PLA, Overfitting e Regularização',
      href: '/modulos/modelos-lineares',
      moduleLabel: 'Módulo 2',
    },
    {
      section: '4. Probabilidade, Estatística e Bootstrap (Págs. 6–10, 12, 14)',
      topics: 'Esperança, Variância, Erro Padrão, Integral Gaussiana, Normal, Z-Score, CDF/PPF, IC e Bootstrap',
      href: '/modulos/metodos-estatisticos',
      moduleLabel: 'Módulo 3',
    },
    {
      section: '5 & 6. Modelos Não Lineares, Taylor e Newton (Págs. 15–19)',
      topics: 'Sigmoide, Odds/Logit/OR, Bernoulli (Moeda), Log-Likelihood, Hessiana e Newton-Raphson',
      href: '/modulos/modelos-nao-lineares',
      moduleLabel: 'Módulo 4',
    },
    {
      section: '7. Avaliação de Classificação Binária (Pág. 20)',
      topics: 'Limiar L, Matriz de Confusão, TPR, PPV, TNR, F1-Score, Curva ROC e AUC',
      href: '/modulos/avaliacao-classificacao',
      moduleLabel: 'Módulo 5',
    },
  ];

  const books = [
    {
      title: 'Caderno de Anotações da Disciplina de Ciência de Dados (Ago–Out 2026)',
      author: 'Anotações Manuscritas (20 páginas)',
      category: 'Roteiro Curricular Base',
      description:
        'Caderno completo que guia toda a trilha da plataforma: da Álgebra Linear e Gauss-Jordan até Bootstrap, Regressão Logística, Newton e Curva ROC/AUC.',
      file: 'Caderno Completo (20 páginas • Seções 1 a 7)',
      badge: 'Currículo Base',
    },
    {
      title: 'Manual Completo: Modelos Lineares em Ciência de Dados',
      category: 'Apostila Autoral da Disciplina',
      description:
        'Da equação da reta ao formalismo matricial, projeção ortogonal de mínimos quadrados, Equação Normal e convergência do Gradiente Descendente.',
      file: 'docs/Manual Completo_ Modelos Lineares em Ciência de Dados.pdf',
      filename: 'Manual Completo_ Modelos Lineares em Ciência de Dados.pdf',
      badge: 'Essencial',
    },
    {
      title: 'Manual Completo: Modelos Não-Lineares em Ciência de Dados',
      category: 'Apostila Autoral da Disciplina',
      description:
        'Saturação física, função Sigmoide, Log-Likelihood de Bernoulli, Matriz Hessiana e otimização por Newton-Raphson vs. Gradiente.',
      file: 'docs/Manual Completo_ Modelos Não-Lineares em Ciência de Dados.pdf',
      filename: 'Manual Completo_ Modelos Não-Lineares em Ciência de Dados.pdf',
      badge: 'Essencial',
    },
    {
      title: 'Linear Algebra and Its Applications',
      author: 'Gilbert Strang',
      category: 'Álgebra Linear Matricial',
      description:
        'A obra de referência mundial sobre os quatro subespaços fundamentais, projeções ortogonais e decomposição em autovalores.',
      file: 'docs/Gilbert_Strang_Linear_Algebra_and_Its_Applicatio_230928_225121.pdf',
      filename: 'Gilbert_Strang_Linear_Algebra_and_Its_Applicatio_230928_225121.pdf',
      badge: 'Referência',
    },
    {
      title: 'Probabilidade e Estatística para Engenharia e Ciências',
      author: 'Jay L. Devore',
      category: 'Probabilidade & Estatística',
      description:
        'Distribuições Normal, Z-score, Teorema Central do Limite, testes de hipóteses e intervalos de confiança.',
      file: 'docs/Probalidade-e-Estatistica-para-Engenharia-e-Ciencias-Devore.pdf',
      filename: 'Probalidade-e-Estatistica-para-Engenharia-e-Ciencias-Devore.pdf',
      badge: 'Referência',
    },
    {
      title: 'Data Science do Zero: Primeiras Regras com o Python',
      author: 'Joel Grus',
      category: 'Algoritmos em Python Puro',
      description:
        'Construção de algoritmos de Machine Learning sem depender de bibliotecas prontas como scikit-learn.',
      file: 'docs/Data Science do zero Primeiras regras com o Python (Joel Grus).pdf',
      filename: 'Data Science do zero Primeiras regras com o Python (Joel Grus).pdf',
      badge: 'Prático',
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
          <span>Módulo 6 • Biblioteca & Acervo</span>
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Library className="w-8 h-8 text-blue-400" />
          Acervo Bibliográfico & Mapa do Caderno
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Correspondência direta entre as 20 páginas do caderno da disciplina e os módulos interativos da
          plataforma, além dos livros armazenados em <code className="text-blue-300 font-mono">docs/</code>.
        </p>
      </div>

      {/* Notebook to Module Index */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Compass className="w-5 h-5 text-cyan-400" />
          <span>Mapa Completo: Caderno (Págs. 1–20) → Módulos em src/</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {notebookMap.map((item) => (
            <Link
              key={item.section}
              href={item.href}
              className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 hover:border-blue-500/40 hover:bg-slate-900 transition flex flex-col justify-between gap-2"
            >
              <div>
                <div className="text-xs font-bold text-blue-300 group-hover:text-blue-200">
                  {item.section}
                </div>
                <p className="text-xs text-slate-400 mt-1">{item.topics}</p>
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-400 pt-2 border-t border-slate-800/70">
                <span>{item.moduleLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Books Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {books.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col justify-between hover:border-slate-700 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                  {item.category}
                </span>
                <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {item.badge}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-1">{item.title}</h3>
              {item.author && (
                <p className="text-xs text-slate-400 mt-0.5 font-medium">Autor: {item.author}</p>
              )}
              <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{item.description}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[11px] text-slate-500 truncate max-w-[220px]">
                {item.file}
              </span>
              {item.filename ? (
                <div className="flex items-center gap-2">
                  <a
                    href={`/api/docs/${encodeURIComponent(item.filename)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-300 hover:bg-blue-600/30 font-medium transition"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Abrir PDF</span>
                  </a>
                  <a
                    href={`/api/docs/${encodeURIComponent(item.filename)}?download=1`}
                    download={item.filename}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition"
                  >
                    <Download className="w-3 h-3" />
                    <span>Baixar</span>
                  </a>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Mapeado acima</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
