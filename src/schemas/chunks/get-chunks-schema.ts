import { z } from 'zod'

export const getChunksSchema = z.object({
  expression: z.string().optional(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(3),
})

export type GetChunksFilter = z.infer<typeof getChunksSchema>
