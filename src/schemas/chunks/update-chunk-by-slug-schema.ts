import { z } from 'zod'

const microCollocationSchema = z.object({
  category: z.string().optional(),
  example: z.string().min(1),
  frequency: z.string().min(1),
  pattern: z.string().min(1),
})

export const updateChunkBySlugSchema = z.object({
  associativePhoneticMethod: z.string().trim().min(1).optional(),
  audioUrl: z.string().url().nullable().optional(),
  cefrLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).nullable().optional(),
  commonMistake: z.string().trim().nullable().optional(),
  contextExamples: z
    .array(z.string().trim().min(1))
    .max(3, 'Você pode adicionar no máximo 3 exemplos de contexto.')
    .nullable()
    .optional(),
  exampleSentence: z
    .union([z.array(z.string().min(1)).min(1), z.string().min(1)])
    .optional(),
  explanationContext: z
    .union([z.array(z.string().min(1)).min(1), z.string().min(1)])
    .nullable()
    .optional(),
  expression: z.string().trim().min(1).optional(),
  grammarPattern: z.string().trim().nullable().optional(),
  isSeparable: z.boolean().nullable().optional(),
  meaning: z
    .union([z.array(z.string().min(1)).min(1), z.string().min(1)])
    .optional(),
  microCollocations: z.array(microCollocationSchema).nullable().optional(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .optional(),
  usageContext: z.string().trim().nullable().optional(),
  visuospatialAnchor: z.string().trim().nullable().optional(),
})

export type UpdateChunkBySlugInput = z.infer<typeof updateChunkBySlugSchema>
