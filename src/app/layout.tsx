import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'Ciência de Dados Sem Medo • Plataforma Educacional Interativa',
  description:
    'Aprenda Modelos Lineares, Não-Lineares, Álgebra Matricial e Otimização com simuladores interativos e rigor didático.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 flex antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

