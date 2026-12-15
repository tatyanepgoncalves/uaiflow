import { z } from 'zod'

const level = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])

export const updateUserContext = z
  .object({
    title: z.string().trim().min(1),
    description: z.string(),
    currentLevel: level,
    goalLevel: level,
    interests: z.array(z.string()).nullable().optional(),
    dailyGoalChunks: z.number().int().min(1).max(100),
  })
  .partial()

export type UpdateUserContextBodyData = z.infer<typeof updateUserContext>

export const updateActiveUserContext = z.object({
  isActive: z.boolean().default(true),
})

export type UpdateActiveUserContextBodyData = z.infer<
  typeof updateActiveUserContext
>
