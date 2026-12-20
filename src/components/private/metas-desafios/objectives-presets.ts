import type { CEFRLevel } from '@/types/uaiFlow'

export type ObjectivePresetType = 'GOAL' | 'DIFFICULTY'

export interface ObjectivePreset {
  description: string
  id: string
  label: string
  /** Se omitido, o preset aparece para qualquer idioma. */
  languages?: readonly string[]
  level: CEFRLevel
  title: string
  type: ObjectivePresetType
}

export const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export const OBJECTIVE_PRESETS: ObjectivePreset[] = [
  // A1 — Metas
  {
    id: 'a1-goal-intro',
    level: 'A1',
    type: 'GOAL',
    label: 'Apresentações básicas',
    title: 'Me apresentar e fazer perguntas simples',
    description:
      'Conseguir dizer meu nome, origem, profissão e fazer perguntas básicas em encontros iniciais com naturalidade.',
  },
  {
    id: 'a1-goal-routine',
    level: 'A1',
    type: 'GOAL',
    label: 'Rotina e pedidos',
    title: 'Pedir comida e resolver tarefas cotidianas',
    description:
      'Usar expressões essenciais em cafés, restaurantes, compras e transporte sem travar.',
  },
  // A1 — Dificuldades
  {
    id: 'a1-diff-listening',
    level: 'A1',
    type: 'DIFFICULTY',
    label: 'Fala rápida',
    title: 'Entender nativos falando em velocidade normal',
    description:
      'Tenho dificuldade em identificar onde termina uma palavra e começa outra quando ouço diálogos falados rapidamente.',
  },
  {
    id: 'a1-diff-verbs',
    level: 'A1',
    type: 'DIFFICULTY',
    label: 'Presente simples',
    title: 'Conjugação básica e ordem das frases',
    description:
      'Confundo a estrutura de perguntas e negativas no presente na hora de montar frases.',
  },

  // A2 — Metas
  {
    id: 'a2-goal-past',
    level: 'A2',
    type: 'GOAL',
    label: 'Contar experiências',
    title: 'Relatar acontecimentos passados e planos',
    description:
      'Descrever o que fiz no fim de semana, contar histórias curtas e falar sobre planos futuros com clareza.',
  },
  {
    id: 'a2-goal-travel',
    level: 'A2',
    type: 'GOAL',
    label: 'Viagens e imprevistos',
    title: 'Resolver imprevistos em viagens internacionais',
    description:
      'Pedir ajuda, remarcar horários e explicar problemas simples em aeroportos e hotéis.',
  },
  // A2 — Dificuldades (universais)
  {
    id: 'a2-diff-prepositions',
    level: 'A2',
    type: 'DIFFICULTY',
    label: 'Preposições',
    title: 'Diferenciar preposições de tempo e lugar',
    description:
      'Ainda hesito ao escolher a preposição correta em frases espontâneas do dia a dia.',
  },
  {
    id: 'a2-diff-past-irregular',
    level: 'A2',
    type: 'DIFFICULTY',
    label: 'Verbos no passado',
    title: 'Lembrar formas irregulares no passado',
    description:
      'Acabo usando o presente ou errando verbos irregulares comuns quando falo rápido.',
  },
  // A2 — Dificuldade específica (Inglês)
  {
    id: 'a2-diff-en-prepositions',
    level: 'A2',
    type: 'DIFFICULTY',
    languages: ['ingles', 'en'],
    label: 'Preposições (in/on/at)',
    title: 'Diferenciar preposições de tempo e lugar (in/on/at)',
    description:
      'Ainda hesito ao escolher entre in, on e at em frases espontâneas do dia a dia.',
  },

  // B1 — Metas
  {
    id: 'b1-goal-opinions',
    level: 'B1',
    type: 'GOAL',
    label: 'Expressar opiniões',
    title: 'Defender pontos de vista em conversas',
    description:
      'Concordar, discordar educadamente e explicar os motivos da minha opinião em conversas cotidianas e de trabalho.',
  },
  {
    id: 'b1-goal-standup',
    level: 'B1',
    type: 'GOAL',
    label: 'Reuniões e dailies',
    title: 'Participar de reuniões sem roteiro',
    description:
      'Relatar progresso de tarefas, mencionar bloqueios e responder perguntas diretas em reuniões de equipe.',
  },
  // B1 — Dificuldades (universais)
  {
    id: 'b1-diff-connectors',
    level: 'B1',
    type: 'DIFFICULTY',
    label: 'Conectivos e fluidez',
    title: 'Evitar pausas longas e frases desconexas',
    description:
      'Repito muito os mesmos conectivos simples e sinto dificuldade para ligar ideias mais longas.',
  },
  {
    id: 'b1-diff-idiomatic-verbs',
    level: 'B1',
    type: 'DIFFICULTY',
    label: 'Expressões verbais',
    title: 'Compreender e aplicar expressões verbais do cotidiano',
    description:
      'Entendo o sentido literal das palavras, mas perco o significado idiomático em conversas informais.',
  },
  // B1 — Dificuldade específica (Inglês)
  {
    id: 'b1-diff-en-phrasal',
    level: 'B1',
    type: 'DIFFICULTY',
    languages: ['ingles', 'en'],
    label: 'Phrasal verbs comuns',
    title: 'Compreender e aplicar phrasal verbs do cotidiano',
    description:
      'Entendo o sentido literal das palavras, mas perco o significado idiomático em conversas informais.',
  },

  // B2 — Metas
  {
    id: 'b2-goal-negotiation',
    level: 'B2',
    type: 'GOAL',
    label: 'Negociação e debate',
    title: 'Argumentar com precisão e naturalidade',
    description:
      'Propor alternativas, negociar prazos e expressar discordância construtiva sem soar defensivo.',
  },
  {
    id: 'b2-goal-interviews',
    level: 'B2',
    type: 'GOAL',
    label: 'Entrevistas técnicas',
    title: 'Explicar decisões técnicas e trade-offs',
    description:
      'Detalhar arquitetura de sistemas, resolver problemas em voz alta e responder perguntas comportamentais com confiança.',
  },
  // B2 — Dificuldades
  {
    id: 'b2-diff-nuance',
    level: 'B2',
    type: 'DIFFICULTY',
    label: 'Nuance e registro',
    title: 'Ajustar formalidade conforme o interlocutor',
    description:
      'Às vezes soo direto demais ou informal demais em e-mails e reuniões profissionais.',
  },
  {
    id: 'b2-diff-collocations',
    level: 'B2',
    type: 'DIFFICULTY',
    label: 'Combinações naturais',
    title: 'Evitar tradução literal do português',
    description:
      'Uso estruturas gramaticalmente corretas, mas que não soam como um falante nativo diria.',
  },

  // C1 — Metas
  {
    id: 'c1-goal-leadership',
    level: 'C1',
    type: 'GOAL',
    label: 'Liderança e persuasão',
    title: 'Conduzir apresentações estratégicas e feedbacks',
    description:
      'Influenciar decisões, sintetizar cenários complexos e dar feedbacks delicados com diplomacia.',
  },
  {
    id: 'c1-goal-media',
    level: 'C1',
    type: 'GOAL',
    label: 'Mídia sem legendas',
    title: 'Acompanhar debates, podcasts e humor sutil',
    description:
      'Captar ironia, referências culturais e variações de sotaque sem esforço consciente.',
  },
  // C1 — Dificuldades
  {
    id: 'c1-diff-idioms',
    level: 'C1',
    type: 'DIFFICULTY',
    label: 'Expressões idiomáticas',
    title: 'Incorporar expressões avançadas ativamente',
    description:
      'Reconheço expressões sofisticadas ao ler ou ouvir, mas raramente as uso na minha fala espontânea.',
  },
  {
    id: 'c1-diff-precision',
    level: 'C1',
    type: 'DIFFICULTY',
    label: 'Precisão lexical',
    title: 'Substituir verbos genéricos por termos exatos',
    description:
      'Quero variar meu vocabulário para evitar repetições em textos longos e apresentações.',
  },

  // C2 — Metas
  {
    id: 'c2-goal-mastery',
    level: 'C2',
    type: 'GOAL',
    label: 'Domínio estilístico',
    title: 'Dominar registros literários, retóricos e técnicos',
    description:
      'Alternar entre linguagem acadêmica, executiva e coloquial com precisão de subtexto e estilo.',
  },
  // C2 — Dificuldades
  {
    id: 'c2-diff-regional',
    level: 'C2',
    type: 'DIFFICULTY',
    label: 'Gírias regionais',
    title: 'Captar regionalismos e referências locais nichadas',
    description:
      'Compreender expressões muito específicas de determinadas regiões ou gerações em obras culturais.',
  },
]
