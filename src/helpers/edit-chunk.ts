import type { UpdateChunkBySlugInput } from '@/schemas/chunks/update-chunk-by-slug-schema'
import type { Chunks } from '@/types/chunks'

export interface FormValues {
  associativePhoneticMethod: string
  cefrLevel: UpdateChunkBySlugInput['cefrLevel']
  commonMistake: string | null
  contextExamples: string[]
  exampleSentence: string | string[]
  explanationContext: string | string[] | null
  expression: string
  grammarPattern: string | null
  isSeparable: UpdateChunkBySlugInput['isSeparable']
  meaning: string | string[]
  newContextExample: string
  type: NonNullable<UpdateChunkBySlugInput['type']>
  usageContext: string | null
  visuospatialAnchor: string | null
}

export function toInitialValues(chunk: Chunks): FormValues {
  return {
    expression: chunk.expression ?? '',
    type: (chunk.type ?? 'CHUNK') as FormValues['type'],
    cefrLevel: chunk.cefrLevel ?? null,
    isSeparable: chunk.isSeparable ?? null,
    meaning: chunk.meaning ?? '',
    exampleSentence: chunk.exampleSentence ?? '',
    explanationContext: chunk.explanationContext ?? null,
    usageContext: chunk.usageContext ?? null,
    grammarPattern: chunk.grammarPattern ?? null,
    commonMistake: chunk.commonMistake ?? null,
    visuospatialAnchor: chunk.visuospatialAnchor ?? null,
    associativePhoneticMethod: chunk.associativePhoneticMethod ?? '',
    contextExamples: Array.isArray(chunk.contextExamples)
      ? chunk.contextExamples
      : [],
    newContextExample: '',
  }
}

export function hasText(value: string | string[] | null | undefined): boolean {
  if (!value) {
    return false
  }
  if (Array.isArray(value)) {
    return value.some((item) => item.trim().length > 0)
  }
  return value.trim().length > 0
}

export function cleanTextOrArray(
  value: string | string[] | null | undefined
): string | string[] | null {
  if (Array.isArray(value)) {
    const items = value.map((item) => item.trim()).filter(Boolean)
    return items.length > 0 ? items : null
  }
  return trimOrNull(value ?? null)
}

export type TextOrArray = string | string[] | null

export interface EditChunkFormState {
  associativePhoneticMethod: string
  cefrLevel: UpdateChunkBySlugInput['cefrLevel']
  commonMistake: string | null
  contextExamples: string[]
  exampleSentence: string | string[]
  explanationContext: TextOrArray
  expression: string
  grammarPattern: string | null
  isSeparable: UpdateChunkBySlugInput['isSeparable']
  meaning: string | string[]
  newContextExample: string
  type: NonNullable<UpdateChunkBySlugInput['type']>
  usageContext: string | null
  visuospatialAnchor: string | null
}

export const trimOrNull = (value?: string | null) => {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

export const isEqual = (a: unknown, b: unknown) =>
  JSON.stringify(a ?? null) === JSON.stringify(b ?? null)

export const setChangedField = <T, K extends keyof UpdateChunkBySlugInput>(
  body: UpdateChunkBySlugInput,
  key: K,
  value: T,
  original: unknown,
  transform?: (value: T) => UpdateChunkBySlugInput[K]
) => {
  if (!isEqual(value, original)) {
    Object.assign(body, { [key]: transform ? transform(value) : value })
  }
}
