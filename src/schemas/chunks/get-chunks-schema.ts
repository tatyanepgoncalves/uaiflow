import { z } from 'zod'

export const getChunksSchema = z.object({
  expression: z.string().optional(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .optional(),
})

export type GetChunksFilter = z.infer<typeof getChunksSchema>
