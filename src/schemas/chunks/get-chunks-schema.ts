import { z } from 'zod'

export const getChunksSchema = z.object({
  expression: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(3),
  page: z.coerce.number().int().min(1).default(1),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .optional(),
})

export type GetChunksFilter = z.infer<typeof getChunksSchema>
