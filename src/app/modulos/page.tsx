import React from 'react';
import Link from 'next/link';
import {
  Layers,
  LineChart,
  BarChart2,
  GitCommit,
  Target,
  Library,
  ArrowRight,
  Compass,
} from 'lucide-react';

const modules = [
  {
    badge: 'Módulo 1',
    title: 'Fundamentos Vetoriais & Álgebra Linear',
    description:
      'Produto escalar, visões de Xw, eliminação de Gauss-Jordan (N = D), projeção ortogonal em Col(X) e premissas da inversa.',
    href: '/modulos/fundamentos-vetoriais',
    icon: Layers,
    accent: 'text-blue-400 border-blue-500/20 bg-blue-500/10',
  },
  {
    badge: 'Módulo 2',
    title: 'Modelos Lineares & Otimização',
    description:
      'Derivação matricial do MSE, Equação Normal, Gradiente Descendente 1D/2D, Normalização, PLA, Overfitting e Regularização.',
    href: '/modulos/modelos-lineares',
    icon: LineChart,
    accent: 'text-emerald-300 border-emerald-500/20 bg-emerald-500/10',
  },
  {
    badge: 'Módulo 3',
    title: 'Métodos Estatísticos & Bootstrap',
    description:
      'Esperança, variância, erro padrão, Integral Gaussiana, Normal, Z-score, CDF/PPF, Intervalos de Confiança e Bootstrap.',
    href: '/modulos/metodos-estatisticos',
    icon: BarChart2,
    accent: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
  },
  {
    badge: 'Módulo 4',
    title: 'Modelos Não-Lineares & Newton',
    description:
      'Sigmoide, Odds/Logit/OR, Bernoulli e Log-Likelihood, Série de Taylor de 2ª ordem, Matriz Hessiana e Newton-Raphson.',
    href: '/modulos/modelos-nao-lineares',
    icon: GitCommit,
    accent: 'text-purple-300 border-purple-500/20 bg-purple-500/10',
  },
  {
    badge: 'Módulo 5',
    title: 'Avaliação de Classificadores',
    description:
      'Limiar de corte, Matriz de Confusão, Acurácia, Recall (TPR), Precisão (PPV), Especificidade, F1-Score, Curva ROC e AUC.',
    href: '/modulos/avaliacao-classificacao',
    icon: Target,
    accent: 'text-cyan-300 border-cyan-500/20 bg-cyan-500/10',
  },
  {
    badge: 'Módulo 6',
    title: 'Biblioteca & Acervo',
    description:
      'Caderno completo da disciplina (20 páginas), manuais autorais e livros de referência em PDF.',
    href: '/modulos/biblioteca',
    icon: Library,
    accent: 'text-slate-300 border-slate-700 bg-slate-800',
  },
];

export default function ModulesIndexPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Trilha Completa da Disciplina</span>
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-white tracking-tight">
          Todos os Módulos de Estudo
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Selecione qualquer módulo abaixo para acessar a teoria completa e os laboratórios interativos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-700 hover:bg-slate-900 transition flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-full border ${mod.accent}`}>
                    {mod.badge}
                  </span>
                  <Icon className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition" />
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition">
                  {mod.title}
                </h2>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{mod.description}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                <span>Abrir módulo</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
