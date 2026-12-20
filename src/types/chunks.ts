import type { Sentences } from './sentences'
import type { CEFRLevel } from './uaiFlow'

export interface Chunks {
  associativePhoneticMethod: string
  audioUrl: string | null
  cefrLevel: CEFRLevel
  commonMistake: string
  contextExamples: string[] | null
  createdAt: string
  exampleSentence: string
  explanationContext: string | null
  expression: string
  grammarPattern: string
  id: string
  isSeparable: boolean
  language: LanguageChunk
  meaning: string[]
  microCollocations: MicroCollocations[] | null
  sentences: Sentences[] | null
  slug: string
  totalSentences: number
  type: string
  updatedAt: string | null
  usageContext: string | null
  userProgress: UserProgress
  visuospatialAnchor: string | null
}

export interface UserProgress {
  nextReviewAt: string | null
}

export interface LanguageChunk {
  accent: AccentChunk
  code: string
  id: string
  name: string
}

export interface AccentChunk {
  flag: string
  id: string
  name: string
}

interface MicroCollocations {
  category: string
  example: string
  frequency: string
  pattern: string
}

export const cefrLevel = [
  { label: 'A1 - Iniciante', value: 'A1' },
  { label: 'A2 - Iniciante Superior', value: 'A2' },
  { label: 'B1 - Intermediário', value: 'B1' },
  { label: 'B2 - Intermediário Superior', value: 'B2' },
  { label: 'C1 - Avançado', value: 'C1' },
  { label: 'C2 - Profissional', value: 'C2' },
]

export const typeChunks = [
  { label: 'Collocation', value: 'COLLOCATION' },
  { label: 'Frase Fixa', value: 'FIXED PHRASE' },
  { label: 'Phrasal Verb', value: 'PHRASAL VERB' },
  { label: 'Expressão Idiomática', value: 'IDIOM' },
  { label: 'Bloco de Frase', value: 'CHUNK' },
] as const
