import { z } from 'zod'

export const createUserContext = z.object({
  title: z.string(),
  description: z.string(),
  languageSlug: z.string(),
  isActive: z.boolean().default(true),
  currentLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).default('A1'),
  goalLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).default('B1'),
  interests: z
    .union([z.string(), z.array(z.string())])
    .nullable()
    .optional(),
  dailyGoalChunks: z.number().int().min(1).max(100).default(3),
})

export type CreateUserContextBodyData = z.infer<typeof createUserContext>
