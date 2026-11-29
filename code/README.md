# Algoritmos em Python Puro (Estilo Joel Grus)

Os algoritmos didáticos da disciplina em **Python puro** (sem dependências externas como `scikit-learn` ou `numpy`) estão documentados diretamente ao final de cada módulo da plataforma web (`src/app/modulos/`), acompanhando a mesma progressão do caderno:

- **Módulo 2 (`modelos-lineares`):** Otimização via Gradiente Descendente 1D no exemplo dos apartamentos (`X = [1.0, 2.0, 3.0]`, `y = [2.0, 3.0, 5.0]`).
- **Módulo 3 (`metodos-estatisticos`):** Reamostragem **Bootstrap** e Intervalo de Confiança 95% sobre a amostra `[7, 10, 8, 8, 7]`.
- **Módulo 4 (`modelos-nao-lineares`):** Classificador logístico binário via **Gradiente Descendente** e **Método de Newton-Raphson** (Matriz Hessiana $2 \times 2$).
- **Módulo 5 (`avaliacao-classificacao`):** Cálculo de Matriz de Confusão (`TP`, `FN`, `FP`, `TN`), `TPR`, `PPV` e `F1-Score` para um limiar de corte $L$.

## Como executar qualquer script localmente

Copie o bloco Python do módulo desejado para um arquivo `.py` (ex.: `experimento.py`) e execute com Python 3:

```bash
python3 experimento.py
```
