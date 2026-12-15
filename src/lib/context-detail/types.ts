import type { UserProgress } from '@/types/chunks'
import type { CEFRLevel } from '@/types/uaiFlow'
import type { Accent, Language } from '../types'

export type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger'

export type ChunkType =
  | 'COLLOCATION'
  | 'IDIOM'
  | 'PHRASAL VERB'
  | 'FIXED PHRASE'
  | 'CHUNK'

export type MasteryStage = 'ACQUISITION' | 'REINFORCEMENT' | 'CRYSTALLIZED'

export type StatId = 'volume' | 'stability' | 'cadence' | 'streak'

export interface StatMetric {
  hint: string
  hintTone: Tone
  id: StatId
  label: string
  progress: number
  suffix: string
  tone: Tone
  value: string
}

export interface SrsStage {
  count: number
  description: string
  id: MasteryStage
  label: string
}

export interface ChunkExample {
  highlight: string
  text: string
}

export interface ContextChunk {
  associativePhoneticMethod: string
  audioUrl: string | null
  cefrLevel: CEFRLevel
  contextExamples: string[] | null
  createdAt: string
  exampleSentence: string
  explanationContext: string | null
  expression: string
  id: string
  isSeparable: boolean
  meaning: string[]
  slug: string
  type: string
  updatedAt: string | null
  usageContext: string | null
  userProgress: UserProgress
  visuospatialAnchor: string | null
}

export interface NeuroInsight {
  body: string
  label: string
  reference: string
  referenceHref: string
  stat: { label: string; value: string }
  title: string
}

export interface ContextDetail {
  accent: Accent
  chunks: ContextChunk[]
  dueTodayCount: number
  insight: NeuroInsight
  language: Language
  level: string
  retentionPercent: number
  slug: string
  srs: { history: number[]; stages: SrsStage[] }
  stats: StatMetric[]
  statusLabel: string
  title: string
  totalChunks: number
  trigger: string
}
