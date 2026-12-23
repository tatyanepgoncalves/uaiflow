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
  // A1 — Metas (destravar o mínimo funcional)
  {
    id: 'a1-goal-survive-chat',
    level: 'A1',
    type: 'GOAL',
    label: 'Sobreviver ao básico',
    title: 'Montar frases curtas sem depender de tradutor',
    description:
      'Responder perguntas simples, dizer quem sou e pedir o essencial usando blocos prontos do dia a dia.',
  },
  {
    id: 'a1-goal-routine',
    level: 'A1',
    type: 'GOAL',
    label: 'Pedidos e rotina',
    title: 'Pedir itens e resolver situações simples',
    description:
      'Usar frases diretas em lojas, cafés, suporte e mensagens curtas sem travar na primeira palavra.',
  },
  // A1 — Dificuldades
  {
    id: 'a1-diff-blank-mind',
    level: 'A1',
    type: 'DIFFICULTY',
    label: 'Branco total',
    title: 'Não conseguir formar nem uma frase simples',
    description:
      'Até reconheço algumas palavras isoladas, mas na hora de falar ou escrever a mente trava e não sai nada.',
  },
  {
    id: 'a1-diff-word-order',
    level: 'A1',
    type: 'DIFFICULTY',
    label: 'Montar a frase',
    title: 'Travamento na ordem de perguntas e negativas',
    description:
      'Fico em dúvida sobre como começar a frase e acabo desistindo de responder.',
  },

  // A2 — Metas (sair do "leio um pouco, mas não me comunico")
  {
    id: 'a2-goal-first-replies',
    level: 'A2',
    type: 'GOAL',
    label: 'Primeiras respostas',
    title: 'Sair do zero na fala e manter trocas curtas',
    description:
      'Conseguir responder perguntas diretas, confirmar entendimentos e pedir repetição sem abandonar a conversa.',
  },
  {
    id: 'a2-goal-past-plans',
    level: 'A2',
    type: 'GOAL',
    label: 'Relatos simples',
    title: 'Contar o que fiz e o que vou fazer em frases curtas',
    description:
      'Explicar minha rotina, um problema simples ou um plano próximo usando estruturas diretas.',
  },
  {
    id: 'a2-goal-travel',
    level: 'A2',
    type: 'GOAL',
    label: 'Imprevistos básicos',
    title: 'Pedir ajuda e resolver pendências fora do script',
    description:
      'Lidar com atrasos, dúvidas de check-in ou mensagens de suporte sem precisar reescrever tudo no tradutor.',
  },
  // A2 — Dificuldades (foco em bloqueio de comunicação)
  {
    id: 'a2-diff-zero-output',
    level: 'A2',
    type: 'DIFFICULTY',
    label: 'Nível A2, fala zerada',
    title: 'Tenho base passiva, mas não consigo me comunicar',
    description:
      'Consigo pescar o sentido geral de algumas coisas, mas não tenho repertório ativo para iniciar ou responder conversas.',
  },
  {
    id: 'a2-diff-mental-translation',
    level: 'A2',
    type: 'DIFFICULTY',
    label: 'Traduzir tudo',
    title: 'Dependência de traduzir do português na cabeça',
    description:
      'Tento montar cada palavra separada em vez de puxar expressões prontas, o que me faz travar.',
  },
  {
    id: 'a2-diff-listening-chunks',
    level: 'A2',
    type: 'DIFFICULTY',
    label: 'Áudio embolado',
    title: 'Perder o fio quando juntam as palavras',
    description:
      'Reconheço a palavra escrita, mas não a identifico quando aparece emendada em áudio ou vídeo.',
  },
  // A2 — Específica (Inglês)
  {
    id: 'a2-diff-en-prepositions',
    level: 'A2',
    type: 'DIFFICULTY',
    languages: ['ingles', 'en'],
    label: 'In / on / at na prática',
    title: 'Hesitar com in, on e at em frases rápidas',
    description:
      'Perco o ritmo tentando acertar a preposição de tempo ou lugar antes mesmo de concluir a ideia.',
  },

  // B1 — Metas
  {
    id: 'b1-goal-standup',
    level: 'B1',
    type: 'GOAL',
    label: 'Dailies e status',
    title: 'Atualizar progresso e bloqueios sem roteiro',
    description:
      'Falar o que fiz, o próximo passo e onde estou travada de forma objetiva em reuniões curtas.',
  },
  {
    id: 'b1-goal-opinions',
    level: 'B1',
    type: 'GOAL',
    label: 'Dar opinião simples',
    title: 'Concordar, discordar e justificar sem rodeios',
    description:
      'Sustentar um ponto de vista básico em chats ou calls sem recorrer ao português.',
  },
  // B1 — Dificuldades
  {
    id: 'b1-diff-connectors',
    level: 'B1',
    type: 'DIFFICULTY',
    label: 'Frases picadas',
    title: 'Dificuldade de emendar ideias com naturalidade',
    description:
      'Consigo falar frases soltas, mas travo quando preciso explicar causa, contraste ou consequência.',
  },
  {
    id: 'b1-diff-idiomatic-verbs',
    level: 'B1',
    type: 'DIFFICULTY',
    label: 'Expressões verbais',
    title: 'Travamento com expressões do dia a dia',
    description:
      'Entendo o literal, mas perco o contexto quando a frase depende de um verbo composto.',
  },
  // B1 — Específica (Inglês)
  {
    id: 'b1-diff-en-phrasal',
    level: 'B1',
    type: 'DIFFICULTY',
    languages: ['ingles', 'en'],
    label: 'Phrasal verbs comuns',
    title: 'Reconhecer e usar phrasal verbs sem travar',
    description:
      'Leio com apoio, mas hesitei em usar expressões como figure out, catch up ou set up na hora.',
  },

  // B2 — Metas
  {
    id: 'b2-goal-interviews',
    level: 'B2',
    type: 'GOAL',
    label: 'Entrevistas técnicas',
    title: 'Explicar projetos, escolhas e trade-offs',
    description:
      'Responder perguntas sobre arquitetura, bugs e decisões de produto com clareza e calma.',
  },
  {
    id: 'b2-goal-negotiation',
    level: 'B2',
    type: 'GOAL',
    label: 'Alinhamento e prazos',
    title: 'Negociar escopo e discordar com educação',
    description:
      'Propor alternativas e ajustar expectativas em conversas profissionais sem soar ríspida.',
  },
  // B2 — Dificuldades
  {
    id: 'b2-diff-collocations',
    level: 'B2',
    type: 'DIFFICULTY',
    label: 'Soar artificial',
    title: 'Estruturas corretas, mas pouco naturais',
    description:
      'Consigo me fazer entender, porém ainda monto frases com cara de tradução literal.',
  },
  {
    id: 'b2-diff-register',
    level: 'B2',
    type: 'DIFFICULTY',
    label: 'Tom e registro',
    title: 'Ajustar formalidade entre chat, e-mail e call',
    description:
      'Fico insegura sobre quando ser mais direta ou mais polida conforme o contexto.',
  },

  // C1 — Metas
  {
    id: 'c1-goal-leadership',
    level: 'C1',
    type: 'GOAL',
    label: 'Apresentações e feedback',
    title: 'Conduzir discussões densas e dar devolutivas',
    description:
      'Sintetizar cenários complexos, defender arquitetura e dar feedbacks sensíveis com precisão.',
  },
  {
    id: 'c1-goal-media',
    level: 'C1',
    type: 'GOAL',
    label: 'Áudio sem apoio',
    title: 'Acompanhar debates, podcasts e humor implícito',
    description:
      'Captar nuances, ironia e mudanças de ritmo sem depender de legenda ou transcrição.',
  },
  // C1 — Dificuldades
  {
    id: 'c1-diff-active-idioms',
    level: 'C1',
    type: 'DIFFICULTY',
    label: 'Vocabulário passivo',
    title: 'Entender expressões avançadas, mas não usá-las',
    description:
      'Reconheço metáforas e colocações fortes, mas volto para o vocabulário seguro quando falo.',
  },
  {
    id: 'c1-diff-precision',
    level: 'C1',
    type: 'DIFFICULTY',
    label: 'Repetição lexical',
    title: 'Evitar verbos genéricos em falas longas',
    description:
      'Quero variar melhor os termos em apresentações e textos técnicos sem perder clareza.',
  },

  // C2 — Metas
  {
    id: 'c2-goal-mastery',
    level: 'C2',
    type: 'GOAL',
    label: 'Domínio de registro',
    title: 'Alternar entre registros técnicos, literários e coloquiais',
    description:
      'Controlar subtexto, retórica e intenção em qualquer audiência com fluidez.',
  },
  // C2 — Dificuldades
  {
    id: 'c2-diff-regional',
    level: 'C2',
    type: 'DIFFICULTY',
    label: 'Nuances locais',
    title: 'Captar gírias regionais e referências de nicho',
    description:
      'Entender marcas geracionais e variações dialetais muito específicas sem perder o subtexto.',
  },
]
