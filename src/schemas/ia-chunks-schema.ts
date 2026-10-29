import { z } from 'zod'

export const createAiChunksSchema = z.object({
  cefrLevelTarget: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).optional(),
  expression: z.string().optional(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE'])
    .optional()
    .default('COLLOCATION'),
})

export type CreateAIChunksForm = z.infer<typeof createAiChunksSchema>

export const autocompleteChunksSchema = z.object({
  cefrLevelTarget: z
    .enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
    .default('A2')
    .optional(),
  expression: z.string(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .optional()
    .default('COLLOCATION'),
})

export type AutocompleteChunksForm = z.infer<typeof autocompleteChunksSchema>
