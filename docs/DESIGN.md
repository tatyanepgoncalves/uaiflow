---
name: Neuro-Cognitive Language Flow
colors:
  surface: '#fdf8ff'
  surface-dim: '#ddd7ef'
  surface-bright: '#fdf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f1ff'
  surface-container: '#f1ebff'
  surface-container-high: '#ece5fd'
  surface-container-highest: '#e6dff7'
  on-surface: '#1c192a'
  on-surface-variant: '#484456'
  inverse-surface: '#312e40'
  inverse-on-surface: '#f4eeff'
  outline: '#797488'
  outline-variant: '#cac3d9'
  surface-tint: '#6132f2'
  primary: '#551ee7'
  on-primary: '#ffffff'
  primary-container: '#6e44ff'
  on-primary-container: '#f0eaff'
  inverse-primary: '#cabeff'
  secondary: '#6e49b1'
  on-secondary: '#ffffff'
  secondary-container: '#b892ff'
  on-secondary-container: '#4a228b'
  tertiary: '#8c3354'
  on-tertiary: '#ffffff'
  tertiary-container: '#aa4b6c'
  on-tertiary-container: '#ffe7eb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e6deff'
  primary-fixed-dim: '#cabeff'
  on-primary-fixed: '#1c0062'
  on-primary-fixed-variant: '#4800d6'
  secondary-fixed: '#ebdcff'
  secondary-fixed-dim: '#d4bbff'
  on-secondary-fixed: '#260059'
  on-secondary-fixed-variant: '#552f97'
  tertiary-fixed: '#ffd9e2'
  tertiary-fixed-dim: '#ffb1c7'
  on-tertiary-fixed: '#3f001c'
  on-tertiary-fixed-variant: '#7c2748'
  background: '#fdf8ff'
  on-background: '#1c192a'
  surface-variant: '#e6dff7'
  surface-bg: '#FAF9FD'
  surface-card: '#FFFFFF'
  surface-border: '#EAE6F8'
  text-muted: '#6B6684'
  accent-pink-glow: '#FFC2E2'
  warm-terracotta: '#EF7A85'
  feedback-success: '#10B981'
  feedback-warning: '#F59E0B'
  feedback-error: '#EF4444'
typography:
  headline-xl:
    fontFamily: Literata
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Literata
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Literata
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-md: 1.5rem
  gutter-lg: 2rem
  margin: 1rem
  margin-md: 2rem
  margin-lg: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

# Design System — uai-flow

> Especificação de design do app de aprendizagem de idiomas baseado em neurociência.

## 1. Estilo Visual

- **Base minimalista:** Espaço em branco generoso, tipografia editorial acolhedora, foco cognitivo profundo (sem distrações desnecessárias).
- **Gamificação e retenção:** Acentos vibrantes, micro-recompensas, streaks, tags de SRS.
- **Formas:** Cantos arredondados orgânicos (border-radius suave de 8px, 12px, 16px, 24px), sombras delicadas de baixa opacidade.

## 2. Paleta de Cores

- **Brand Primary:** #6E44FF (Violeta Elétrico Intenso)
- **Brand Secondary / Accent Light:** #B892FF (Lavanda Suave)
- **Accent Pink Glow:** #FFC2E2 (Rosa Pálido Iluminado)
- **Vibrant Rose / Dopamine Reward:** #FF90B3 (Coral Rosa Vibrante)
- **Warm Terracotta / Alert & Accent:** #EF7A85 (Terracota Quente)
- **Neutros:**
  - Fundo claro / Surface: #FAF9FD (Off-white levemente violeta)
  - Surface Card / Container: #FFFFFF
  - Surface Border: #EAE6F8
  - Text Primary: #1B1829 (Chumbo escuro quente)
  - Text Muted: #6B6684
- **Feedback Semântico:**
  - Sucesso: #10B981 (Verde Esmeralda)
  - Alerta/SRS Revisão: #F59E0B (Âmbar)
  - Correção/Erro: #EF4444 (Vermelho Carmim)

## 3. Tipografia

- **Títulos / Display:** 'Fraunces', serif expressivo editorial, elegante e memorável.
- **Corpo / UI:** 'Inter', sans-serif neutra, legibilidade cristalina em densidades variáveis.

## 4. Componentes Chave

- **Botões:** Pílulas arredondadas com gradientes suaves ou preenchimento sólido vibrante (#6E44FF com hover dinâmico).
- **Cards de Chunks:** Superfícies brancas com bordas sutis (#EAE6F8), elevação limpa, badges de tags semânticas (Phrasal Verb, Collocation, etc).
- **Status de IA & Feedback:** Banners fluidos com tipografia clara e comparação lado-a-lado da frase original e da frase "Native-like".
