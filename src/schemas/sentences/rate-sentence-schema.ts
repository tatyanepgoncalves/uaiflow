import { z } from 'zod'

export const rateSentenceSchema = z.object({
  rating: z.enum(['AGAIN', 'HARD', 'GOOD', 'EASY']),
})

export type RateSentenceData = z.infer<typeof rateSentenceSchema>
