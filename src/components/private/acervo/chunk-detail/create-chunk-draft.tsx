import type { Chunks } from '@/types/chunks'

export interface ChunkDraft {
  associativePhoneticMethod: string
  contextExamples: ContextExampleDraft[]
  exampleSentence: string
  expression: string
  isSeparable: boolean
  meaning: string[]
  microCollocations: MicroCollocationDraft[]
  usageContext: string
  visuospatialAnchor: string
}

export interface ContextExampleDraft {
  id: string
  text: string
}

export interface MicroCollocationDraft {
  category: string
  example: string
  frequency: string
  id: string
  pattern: string
}

export default function createChunkDraft(chunk: Chunks): ChunkDraft {
  return {
    associativePhoneticMethod: chunk.associativePhoneticMethod,
    contextExamples: (chunk.contextExamples ?? []).map((text, index) => ({
      id: `${chunk.slug}-example-${index}`,
      text,
    })),
    exampleSentence: chunk.exampleSentence,
    expression: chunk.expression,
    isSeparable: chunk.isSeparable,
    meaning: chunk.meaning,
    microCollocations: (chunk.microCollocations ?? []).map(
      (microCollocation, index) => ({
        ...microCollocation,
        id: `${chunk.slug}-micro-collocation-${index}`,
      })
    ),
    usageContext: chunk.usageContext ?? '',
    visuospatialAnchor: chunk.visuospatialAnchor ?? '',
  }
}
