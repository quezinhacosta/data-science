'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  LineChart,
  BarChart2,
  GitCommit,
  Layers,
  Search,
  Library,
  Compass,
  GraduationCap,
  Target,
  X,
} from 'lucide-react';

export const navigationModules = [
  {
    title: 'Visão Geral & Trilha',
    description: '4 Pilares, Mapa Conceitual & Problema Central',
    href: '/',
    icon: Compass,
    badge: 'Início',
    keywords: 'pilares mapa conceitual discreta continua ml regressao classificacao',
  },
  {
    title: 'Módulo 1: Fundamentos Vetoriais',
    description: 'Produto Escalar, Xw, Gauss-Jordan & Projeção',
    href: '/modulos/fundamentos-vetoriais',
    icon: Layers,
    badge: 'Vetores',
    keywords: 'produto escalar dot product gauss jordan inversa kernel projeção ortogonal col(x)',
  },
  {
    title: 'Módulo 2: Modelos Lineares',
    description: 'MSE, Derivação Matricial, GD 2D, PLA & Regularização',
    href: '/modulos/modelos-lineares',
    icon: LineChart,
    badge: 'Laboratório',
    highlight: true,
    keywords: 'mse norma euclidiana equacao normal gradiente descendente normalizacao minmax zscore pla overfitting underfitting regularizacao ridge lasso',
  },
  {
    title: 'Módulo 3: Métodos Estatísticos',
    description: 'Esperança, Gaussiana, Z-score, IC & Bootstrap',
    href: '/modulos/metodos-estatisticos',
    icon: BarChart2,
    badge: 'Estatística',
    keywords: 'esperanca variancia erro padrao normal integral gaussiana polares jacobiano cdf ppf intervalo confianca bootstrap',
  },
  {
    title: 'Módulo 4: Modelos Não-Lineares',
    description: 'Sigmoide, Odds, Log-Likelihood, Taylor & Newton',
    href: '/modulos/modelos-nao-lineares',
    icon: GitCommit,
    badge: 'Otimização',
    keywords: 'sigmoide odds logit odds ratio bernoulli moeda log-likelihood bce hessiana taylor newton raphson',
  },
  {
    title: 'Módulo 5: Avaliação & Curva ROC',
    description: 'Threshold, Matriz de Confusão, F1 & AUC',
    href: '/modulos/avaliacao-classificacao',
    icon: Target,
    badge: 'Métricas',
    keywords: 'limiar threshold matriz confusao tp tn fp fn erro tipo acuracia recall tpr precisao ppv especificidade tnr f1 roc auc precision',
  },
  {
    title: 'Módulo 6: Biblioteca & Acervo',
    description: 'Caderno 20 págs, livros de referência & índice',
    href: '/modulos/biblioteca',
    icon: Library,
    badge: 'PDFs',
    keywords: 'caderno pdf livros strang devore joel grus docs acervo',
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState('');

  const query = searchTerm.trim().toLowerCase();
  const filteredModules = navigationModules.filter(
    (m) =>
      m.title.toLowerCase().includes(query) ||
      m.description?.toLowerCase().includes(query) ||
      m.keywords?.toLowerCase().includes(query)
  );

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 shrink-0 border-r border-slate-800 bg-slate-950/95 backdrop-blur-xl flex flex-col h-screen md:sticky md:top-0 md:z-40 select-none transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <Link href="/" onClick={onClose} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-blue-400" />
            </div>
          </div>
          <div>
            <div className="font-bold text-base tracking-tight text-white flex items-center gap-1.5">
              <span>DataScience</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                Sem Medo
              </span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">
              Plataforma Interativa EdTech
            </div>
          </div>
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Search */}
      <div className="px-4 pt-4">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar tópico (ex: ROC, Newton, Odds)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        <div className="px-3 pb-1 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
          Trilha Didática
        </div>
        {filteredModules.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition text-xs ${
                isActive
                  ? 'bg-blue-600/15 border border-blue-500/40 text-blue-300 font-semibold shadow-sm'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Icon
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate">{item.title}</span>
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                        item.highlight
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {item.description}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
        {filteredModules.length === 0 && (
          <div className="px-3 py-4 text-xs text-slate-500 text-center">
            Nenhum módulo encontrado para &quot;{searchTerm}&quot;.
          </div>
        )}
      </nav>

      {/* Footer Info Box */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5 font-semibold text-slate-300 mb-1">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Inspiração &quot;Sem Medo&quot;</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Teoria matemática rigorosa combinada com visualizações interativas passo a passo.
          </p>
        </div>
      </div>
    </aside>
    </>
  );
}
