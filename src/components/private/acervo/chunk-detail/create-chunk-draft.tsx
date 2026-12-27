import type { Chunks } from '@/types/chunks'

export interface ChunkDraft {
  associativePhoneticMethod: string
  contextExamples: ContextExampleDraft[]
  expression: string
  meaning: string[]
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
    expression: chunk.expression,
    meaning: chunk.meaning,
  }
}
