import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathViewProps {
  math: string;
  block?: boolean;
  className?: string;
}

/** Renderiza expressões LaTeX via KaTeX de forma síncrona em SSR e Client Components. */
export function MathView({ math, block = false, className = '' }: MathViewProps) {
  let html = '';
  try {
    html = katex.renderToString(math, {
      displayMode: block,
      throwOnError: false,
      strict: false,
    });
  } catch {
    html = math;
  }

  if (block) {
    return (
      <div
        className={`overflow-x-auto py-1 text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
