import type { CEFRLevel, ContextDefinitionPreset } from '@/types/uaiFlow'

export const PRESET_CONTEXT_DEFINITIONS: ContextDefinitionPreset[] = [
  {
    id: 'tech-work',
    label: 'Trabalho & Reuniões Tech',
    title: 'Daily Standups & Alinhamento Técnico Internacional',
    description:
      'Participar ativamente de reuniões ágeis, explicar bloqueios técnicos, propor soluções e expressar discordância construtiva sem soar defensivo.',
  },
  {
    id: 'entrevistas',
    label: 'Entrevistas de Emprego',
    title: 'Entrevistas Técnicas & Comportamentais',
    description:
      'Apresentar projetos, descrever decisões de arquitetura, responder perguntas situacionais (STAR) e negociar propostas com confiança.',
  },
  {
    id: 'viagens',
    label: 'Viagens & Imersão',
    title: 'Viagens Internacionais & Situações Cotidianas',
    description:
      'Resolver imprevistos em aeroportos, hotéis e restaurantes, pedir informações e conversar espontaneamente com nativos.',
  },
  {
    id: 'cultura-pop',
    label: 'Séries, Filmes & Cultura Pop',
    title: 'Compreensão Natural de Séries, Novelas & Podcasts',
    description:
      'Entender gírias, expressões idiomáticas, humor e diálogos rápidos do dia a dia sem depender de legendas traduzidas.',
  },
  {
    id: 'estudos-academico',
    label: 'Estudos & Pesquisa',
    title: 'Leitura Técnica, Aulas & Debates Acadêmicos',
    description:
      'Compreender documentações, palestras e artigos especializados, além de formular perguntas e resumir ideias com clareza.',
  },
  {
    id: 'social-casual',
    label: 'Conversação Casual',
    title: 'Bate-papo Espontâneo & Conexões Sociais',
    description:
      'Manter conversas informais sobre rotina, hobbies, opiniões e histórias pessoais com fluidez e naturalidade.',
  },
]

export const PRESET_TOPICS = [
  'Tecnologia & Inteligência Artificial',
  'Cinema, Filmes & Séries',
  'Games & E-sports',
  'Ciência, Espaço & Filosofia',
  'Viagens & Culturas Globais',
  'Desenvolvimento Pessoal & Hábitos',
  'Debates e Políticas Globais',
]

export const PRESET_HOBBIES = [
  'Programação & Coding',
  'Leitura & Literatura',
  'Música',
  'Culinária & Gastronomia',
  'Esportes, Corrida & Fitness',
  'Jogos de Tabuleiro & Xadrez',
  'Viagens & Mochilão',
  'Podcasts & Aprendizagem Contínua',
]

export const CEFR_LEVELS: { level: CEFRLevel; title: string; desc: string }[] =
  [
    {
      desc: 'Frases simples e vocabulário básico isolado.',
      level: 'A1',
      title: 'A1 - Iniciante',
    },
    {
      desc: 'Comunicação elementar em rotinas cotidianas.',
      level: 'A2',
      title: 'A2 - Básico Operacional',
    },
    {
      desc: 'Compreende pontos principais e se vira em viagens.',
      level: 'B1',
      title: 'B1 - Intermediário Inicial',
    },
    {
      desc: 'Produção espontânea, reuniões de trabalho e debates.',
      level: 'B2',
      title: 'B2 - Independente / Fluência',
    },
    {
      desc: 'Domínio sofisticado, nuances e vocabulário flexível.',
      level: 'C1',
      title: 'C1 - Avançado Operacional',
    },
    {
      desc: 'Fluência equiparável a falante nativo culto.',
      level: 'C2',
      title: 'C2 - Domínio Pleno',
    },
  ]

export const PRESET_DIFFICULTIES = [
  'Pronúncia e sotaque',
  'Entendimento de áudios rápidos',
  'Gramática e conjugação',
  'Vocabulário técnico / negócios',
  'Bloqueio para falar (timidez)',
  'Manter consistência diária',
]

export const PRESET_GOALS = [
  'Carreira / Oportunidades de Trabalho',
  'Viagens e Turismo',
  'Morar no exterior / Imigração',
  'Estudos / Certificações (TOEFL, IELTS, etc.)',
  'Desenvolvimento Pessoal / Hobby',
  'Consumir mídias (Filmes, Livros, Músicas)',
]
