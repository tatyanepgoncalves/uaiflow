import type { Chunks } from '@/types/chunks'

interface ChunkDraft {
  associativePhoneticMethod: string
  contextExamples: ContextExampleDraft[]
  exampleSentence: string
  expression: string
  isSeparable: boolean
  meaning: string
  usageContext: string
}

interface ContextExampleDraft {
  id: string
  text: string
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
    usageContext: chunk.usageContext ?? '',
  }
}
