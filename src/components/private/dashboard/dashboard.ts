export const CHUNK_TYPES = [
  'COLLOCATION',
  'IDIOM',
  'PHRASAL VERB', // atenção: o valor tem espaço, vem assim do banco
  'FIXED PHRASE',
  'CHUNK',
] as const
export type ChunkType = (typeof CHUNK_TYPES)[number]

export const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
export type CefrLevel = (typeof CEFR_ORDER)[number]

export const SENTENCE_STATUSES = [
  'NATIVE_FLUENCY_APPROVED',
  'APPROVED',
  'NEEDS_REFINEMENT',
  'GRAMMAR_CORRECTION',
  'OFF_TARGET_CHUNK',
] as const
export type SentenceStatus = (typeof SENTENCE_STATUSES)[number]

export const GRAMMAR_TAGS = [
  'PRESENT_SIMPLE',
  'PRESENT_CONTINUOUS',
  'PRESENT_PERFECT',
  'PAST_SIMPLE',
  'PAST_CONTINUOUS',
  'PAST_PERFECT',
  'FUTURE_SIMPLE',
  'GERUND_PATTERN',
  'MODAL_VERBS',
  'PASSIVE_VOICE',
  'CONDITIONALS',
  'PRAGMATIC_ADVANCED',
  'CORPORATE_REGISTER',
  'NATIVE_COLLOCATION',
  'FORMAL_REGISTER',
  'INFORMAL_SPOKEN',
  'IDIOMATIC_USE',
] as const
export type GrammarTag = (typeof GRAMMAR_TAGS)[number]

export type ObjectiveStatus = 'ACTIVE' | 'RESOLVED' | 'ARCHIVED'

export const CHUNK_TYPE_LABEL: Record<ChunkType, string> = {
  COLLOCATION: 'Collocation',
  IDIOM: 'Idiom',
  'PHRASAL VERB': 'Phrasal verb',
  'FIXED PHRASE': 'Fixed phrase',
  CHUNK: 'Chunk',
}

export const SENTENCE_STATUS_LABEL: Record<SentenceStatus, string> = {
  NATIVE_FLUENCY_APPROVED: 'Fluência nativa',
  APPROVED: 'Aprovada',
  NEEDS_REFINEMENT: 'Precisa refinar',
  GRAMMAR_CORRECTION: 'Correção gramatical',
  OFF_TARGET_CHUNK: 'Fora do chunk',
}

// Classes completas para o Tailwind detectar. A cor segue o significado do status.
export const SENTENCE_STATUS_BAR: Record<SentenceStatus, string> = {
  NATIVE_FLUENCY_APPROVED: 'bg-success',
  APPROVED: 'bg-primary-500 dark:bg-secondary-400',
  NEEDS_REFINEMENT: 'bg-warning',
  GRAMMAR_CORRECTION: 'bg-tertiary-500',
  OFF_TARGET_CHUNK: 'bg-destructive',
}

export const GRAMMAR_TAG_LABEL: Record<GrammarTag, string> = {
  PRESENT_SIMPLE: 'Present simple',
  PRESENT_CONTINUOUS: 'Present continuous',
  PRESENT_PERFECT: 'Present perfect',
  PAST_SIMPLE: 'Past simple',
  PAST_CONTINUOUS: 'Past continuous',
  PAST_PERFECT: 'Past perfect',
  FUTURE_SIMPLE: 'Future simple',
  GERUND_PATTERN: 'Gerúndio',
  MODAL_VERBS: 'Modal verbs',
  PASSIVE_VOICE: 'Voz passiva',
  CONDITIONALS: 'Conditionals',
  PRAGMATIC_ADVANCED: 'Pragmática avançada',
  CORPORATE_REGISTER: 'Registro corporativo',
  NATIVE_COLLOCATION: 'Collocation nativa',
  FORMAL_REGISTER: 'Registro formal',
  INFORMAL_SPOKEN: 'Fala informal',
  IDIOMATIC_USE: 'Uso idiomático',
}

type Counts<T extends string> = Partial<Record<T, number>>

// ⚠️ Formato assumido. Ajuste ao que o backend devolve.
export interface DashboardContext {
  currentLevel: CefrLevel
  dailyGoalChunks: number
  goalLevel: CefrLevel
  isActive: boolean
  language: { name: string }
  slug: string
  title: string
}

export interface DashboardData {
  chunksByType: Counts<ChunkType>
  context: DashboardContext
  grammarTags: Counts<GrammarTag>
  objectives: {
    difficulties: Counts<ObjectiveStatus>
    goals: Counts<ObjectiveStatus>
  }
  recentChunks: {
    createdAt: string
    id: string
    text: string
    type: ChunkType
  }[]
  sentencesByStatus: Counts<SentenceStatus>
  summary: {
    dueToday: number
    practicedToday: number
    totalChunks: number
  }
}
