import type { LucideIcon } from 'lucide-react'
import { CheckCheck, RefreshCw, Sprout } from 'lucide-react'
import type { ChunkType, MasteryStage, Tone } from './types'

export const CHUNK_TYPE_META: Record<ChunkType, { label: string; tone: Tone }> =
  {
    CHUNK: { label: 'Chunk', tone: 'neutral' },
    COLLOCATION: { label: 'Collocation', tone: 'danger' },
    'FIXED PHRASE': { label: 'Fixed Phrase', tone: 'neutral' },
    IDIOM: { label: 'Idiom', tone: 'primary' },
    'PHRASAL VERB': { label: 'Phrasal Verb', tone: 'primary' },
  }

export const STAGE_META: Record<
  MasteryStage,
  { icon: LucideIcon; label: string; tone: Tone }
> = {
  ACQUISITION: { icon: Sprout, label: 'Em Aquisição', tone: 'primary' },
  CRYSTALLIZED: { icon: CheckCheck, label: 'Cristalizado', tone: 'success' },
  REINFORCEMENT: { icon: RefreshCw, label: 'Em Reforço', tone: 'warning' },
}

export type ChunkFilter = 'all' | 'today' | 'PHRASAL VERB' | 'COLLOCATION'

export const CHUNK_FILTERS: ReadonlyArray<{ id: ChunkFilter; label: string }> =
  [
    { id: 'all', label: 'Todos' },
    { id: 'today', label: 'Para Hoje' },
    { id: 'PHRASAL VERB', label: 'Phrasal Verbs' },
    { id: 'COLLOCATION', label: 'Collocations' },
  ]

export function getRetentionTone(retention: number): Tone {
  if (retention >= 90) {
    return 'success'
  }
  if (retention >= 70) {
    return 'warning'
  }
  return 'danger'
}
