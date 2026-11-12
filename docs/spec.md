# Especificação do Projeto — uai-flow

> App web de aprendizagem de idiomas baseado em técnicas de neuroaprendizagem.

## 1. Visão Geral

- **Produto:** aplicação web de aprendizagem de idiomas com técnicas de neuroaprendizagem
- **Formato:** SPA (Single Page Application) web responsivo
- **Stack:** Next.js (frontend) + Node.js (backend)
- **Público-alvo:** todos os níveis (CEFR A1–C2)
- **Par de idiomas inicial:** Inglês ↔ Português
- **Modelo de negócio:** gratuito por enquanto (sem assinatura)

## 2. Design e Experiência

- **Base:** minimalista e focada (pouca distração, foco na tarefa de aprender)
- **Camadas progressivas:** gamificação (pontos, streaks, progresso) e imersão (diálogos, cenários, áudio rico) adicionadas sobre a base minimalista
- **Direção:** mistura de minimalista + gamificado/lúdico + imersivo

## 3. Técnicas de Neuroaprendizagem (fasamento)

### Fase 1 — MVP (núcleo pedagógico)

- **SRS** — repetição espaçada (algoritmo SM-2 ou variante)
- **Recall ativo** — testes de recuperação em vez de releitura passiva
- **Microlearning** — lições curtas diárias com streaks
- **Gamificação leve** — pontos, níveis, barra de progresso
- **Dual coding básico** — imagem + áudio associados ao conteúdo

### Fase 2

- **Interleaving** — intercalação de temas numa mesma sessão
- **Chunks e collocations** — blocos e colocações frequentes
- **Mnemônicos** — associações visuais/sonoras
- **Produção ativa guiada** — escrita e fala com scaffolding

### Fase 3

- **Shadowing** — repetição simultânea de áudio
- **Ditado**
- **Imersão contextual** — diálogos, histórias e cenários do mundo real
- **Comprehensible input** — leitores graduados

## 4. Conteúdo

- **Modelo:** híbrido (curado + IA)
  - Base curada por especialistas: estrutura CEFR, decks validados
  - IA para expansão: exemplos, exercícios, mnemônicos — com revisão humana
- **Pipeline de conteúdo:** fila de revisão antes da publicação
- **Licenciamento:** definir licença do conteúdo curado e gerado (risco a vigiar)

## 5. Contas e Persistência

- **Conta desde o início** (login por email ou social)
- **Backend:** autenticação, banco de dados, sincronização de progresso
- **SRS:** scheduler de revisões persistido no servidor

## 6. Conformidade

- **LGPD obrigatória desde o dia 1:**
  - Consentimento explícito
  - Minimização de dados
  - Exclusão de conta e dados a pedido do usuário

## 7. Arquitetura Sugerida (alto nível)

- **Frontend:** Next.js (App Router)
- **Backend:** Node.js (Fastify)
- **Banco de dados:** Postgres
- **Auth:** NextAuth ou credenciais próprias
- **SRS:** scheduler com SM-2 ou variante
- **Áudio:** Web Speech API gratuita do navegador na Fase 1; APIs pagas (TTS/STT) a partir da Fase 3

## 8. Riscos a Vigiar

1. **Custo da IA em escala** — geração de conteúdo para todos os níveis; usar modelos gratuitos/limites de rate no início
2. **Licenciamento** do conteúdo curado e gerado
3. **Qualidade da IA sem revisão** — manter curadoria nos decks-base
4. **LGPD** — conformidade desde o início ao ter contas

## 9. Limitações do Projeto

- Prazo curto para o MVP
- Equipe pequena (1–2 pessoas)
- Orçamento limitado (evitar APIs pagas inicialmente)

---

*Especificação consolidada a partir do briefing do produto — base para a implementação.*
