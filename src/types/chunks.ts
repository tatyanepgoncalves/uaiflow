import type { Language } from './types'

export interface Chunks {
  associativePhoneticMethod: string
  createdAt: string
  exampleSentence: string
  explanationContext: string | null
  expression: string
  id: string
  language: Language
  meaning: string
  slug: string
  totalSentences: number
  type: string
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
  { label: 'Chunk', value: 'CHUNK' },
] as const
