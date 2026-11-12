# Design System — uai-flow

> Especificação de design do app de aprendizagem de idiomas.

## 1. Estilo Visual

Receita equilibrada (minimalista + lúdico + imersivo + vibrante):

- **Base minimalista:** espaço em branco generoso, hierarquia clara, foco na tarefa de aprender
- **Formas arredondadas:** bordas suaves, botões chapados (camada lúdica)
- **Serif editorial nos títulos:** camada imersiva
- **Toques vibrantes:** gradientes pontuais apenas em recompensas e streaks (gamificação)

## 2. Marca

- **Cor principal:** violeta (escala 50–900 para tokens)

### Paleta de cores de base

 --color: #6E44FF;
 --color: #B892FF;
 --color: #FFC2E2;
 --color: #FF90B3;
 --color: #EF7A85;

## 3. Temas

- **Claro** (padrão), **escuro** e **automático** via `prefers-color-scheme`
- Preferência persistida na conta do usuário
- Tokens: `--surface`, `--text`, `--border` para light/dark

## 4. Tipografia (Google Fonts — gratuitas)

- **Fraunces** (serif expressivo) → títulos
- **Inter** (sans neutra) → corpo e UI

## 5. Cores de Estado

Paleta padrão:

- **Verde** — sucesso
- **Vermelho** — erro
- **Âmbar** — aviso

## 6. Componentes (densidade mista)

- **Cards** com sombra suave → lições e conteúdo imersivo
- **Listas** → progresso, streaks, histórico
- **Botões preenchidos** → ações primárias
- **Radius:** `sm 8px`, `md 12px`, `lg 16px`

## 7. Ícones e Ilustrações (híbrido)

- **Lucide/Phosphor outline** por padrão
- **Sólidos** em estados ativos/selecionados

## 8. Motion & Acessibilidade

- Micro-animações de **150–300ms** em hover/foco
- **WCAG AA** como mínimo obrigatório
- **ARIA** completo + navegação por teclado
- Respeitar `prefers-reduced-motion` do SO

## 9. Tokens Iniciais Sugeridos

- `--brand` (violeta) com escalas 50–900
- `--surface`, `--text`, `--border` para light/dark
- Radius: `sm 8px`, `md 12px`, `lg 16px`
- Escala tipográfica com Fraunces (display) e Inter (body)

---

*Design system consolidado a partir do briefing do produto — base para a implementação.*
