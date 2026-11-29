# Ciência de Dados Sem Medo • Plataforma Educacional Interativa

Uma aplicação web educacional voltada para o aprendizado prático e profundo de **Ciência de Dados**, **Álgebra Linear Matricial**, **Métodos Estatísticos Computacionais**, **Modelos Lineares**, **Modelos Não-Lineares** e **Avaliação de Classificadores**.

Inspirada na metodologia do repositório **"MIPS Sem Medo"**, a plataforma combina **intuição visual**, **rigor matemático (KaTeX)** e **simuladores interativos** com telemetria numérica passo a passo.

---

## Metodologia Pedagógica: O Tripé "Sem Medo"

```
┌────────────────────────────────────────────────────────────────────────┐
│                        TRIPÉ DIDÁTICO SEM MEDO                         │
├────────────────────┬────────────────────┬──────────────────────────────┤
│  1. INTUIÇÃO       │  2. MATEMÁTICA     │  3. SIMULADORES              │
│     VISUAL         │     RIGOROSA       │     INTERATIVOS              │
├────────────────────┼────────────────────┼──────────────────────────────┤
│ Analogias do mundo │ Deduções passo a   │ Laboratórios reativos com    │
│ real (apartamentos,│ passo: Gauss-Jordan│ sliders, gráficos SVG em     │
│ velas num quarto   │ Equação Normal,    │ tempo real e telemetria      │
│ escuro, moeda)     │ Taylor e Hessiana. │ numérica de cada iteração.   │
└────────────────────┴────────────────────┴──────────────────────────────┘
```

---

## Arquitetura de Pastas do Repositório

```text
data-science/
├── docs/                                    # Acervo de livros e manuais em PDF
│   ├── Manual Completo_ Modelos Lineares em Ciência de Dados.pdf
│   ├── Manual Completo_ Modelos Não-Lineares em Ciência de Dados.pdf
│   ├── Gilbert_Strang_Linear_Algebra_and_Its_Applicatio_230928_225121.pdf
│   ├── Probalidade-e-Estatistica-para-Engenharia-e-Ciencias-Devore.pdf
│   └── Data Science do zero Primeiras regras com o Python (Joel Grus).pdf
├── code/                                    # Guia dos algoritmos em Python puro
│   └── README.md
├── src/
│   ├── app/                                 # Next.js App Router
│   │   ├── api/docs/[filename]/route.ts     # Endpoint seguro para abrir/baixar PDFs de docs/
│   │   ├── globals.css
│   │   ├── layout.tsx                       # Shell responsivo com Sidebar e Navbar
│   │   ├── page.tsx                         # Dashboard inicial (4 Pilares, Mapa e Trilha)
│   │   └── modulos/
│   │       ├── page.tsx                     # Índice de módulos (/modulos)
│   │       ├── fundamentos-vetoriais/page.tsx   # Módulo 1: Vetores, Gauss-Jordan & Projeção
│   │       ├── modelos-lineares/page.tsx        # Módulo 2: MSE, GD 1D/2D & Regularização
│   │       ├── metodos-estatisticos/page.tsx    # Módulo 3: Normal, Z-Score, IC & Bootstrap
│   │       ├── modelos-nao-lineares/page.tsx    # Módulo 4: Sigmoide, Odds, Taylor & Newton
│   │       ├── avaliacao-classificacao/page.tsx # Módulo 5: Confusão, F1 & Curva ROC/AUC
│   │       └── biblioteca/page.tsx              # Módulo 6: Acervo de PDFs & Mapa do Caderno
│   ├── components/
│   │   ├── layout/                          # AppShell, Sidebar responsiva e Navbar
│   │   ├── simulators/                      # Simuladores visuais interativos
│   │   │   ├── VectorProjectionSimulator.tsx
│   │   │   ├── GradientDescentSimulator.tsx
│   │   │   ├── StatisticalBootstrapSimulator.tsx
│   │   │   ├── LogisticNewtonSimulator.tsx
│   │   │   └── ClassificationMetricsSimulator.tsx
│   │   └── ui/                              # Callout e MathView (KaTeX)
│   ├── lib/
│   │   └── math.ts                          # Funções matemáticas puras testáveis
│   └── types/
│       └── index.ts                         # Interfaces TypeScript
├── tests/
│   └── math.test.ts                         # Testes unitários (node --test)
├── .eslintrc.json
├── package.json
├── tsconfig.json
├── tsconfig.test.json
└── README.md
```

---

## Como Instalar e Executar Localmente

### Pré-requisitos
- **Node.js:** Versão 18.17 ou superior.
- **npm** (ou `pnpm` / `yarn`).

### Comandos

```bash
# 1. Instale as dependências
npm install

# 2. Execute em desenvolvimento
npm run dev

# 3. Rode os testes unitários e o linter
npm test
npm run lint

# 4. Gere o build de produção
npm run build
```
