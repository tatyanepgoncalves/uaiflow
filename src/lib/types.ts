export interface Language {
  accent: Accent
  code: string
  id: string
  name: string
  slug: string
  totalChunks: number
  totalSentences: number
}

export interface Accent {
  description: string[]
  flag: string
  id: string
  name: string
  slug: string
}

export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
export const CHUNK_TYPES = [
  { label: 'Collocation', value: 'COLLOCATION' },
  { label: 'Idiom', value: 'IDIOM' },
  { label: 'Phrasal Verb', value: 'PHRASAL VERB' },
  { label: 'Fixed Phrase', value: 'FIXED PHRASE' },
  { label: 'Chunk Geral', value: 'CHUNK' },
] as const
