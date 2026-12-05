import { z } from 'zod'

export const createUserContext = z.object({
  currentLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  goalLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  dailyGoalChunks: z.number().int().min(1).max(100).default(3),
  description: z.string(),
  interests: z
    .union([z.string(), z.array(z.string())])
    .nullable()
    .optional(),
  isActive: z.boolean().default(true),
  languageSlug: z.string(),
  title: z.string(),
})

export type CreateUserContextBodyData = z.infer<typeof createUserContext>

export const updateUserContext = z.object({
  currentLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  goalLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  dailyGoalChunks: z.number().int().min(1).max(100).default(3),
  description: z.string(),
  interests: z
    .union([z.string(), z.array(z.string())])
    .nullable()
    .optional(),
  isActive: z.boolean().default(true),
  title: z.string(),
})

export type UpdateUserContextBodyData = z.infer<typeof updateUserContext>
