import { z } from 'zod'

export const createLanguageSchema = z.object({
  code: z.string().min(2).optional(),
  name: z.string().min(2).max(100),
})

export type CreateLanguageFormData = z.infer<typeof createLanguageSchema>

export const deleteLanguageSchema = z.object({
  code: z.string().min(2).optional(),
  permanent: z.boolean().default(true),
})

export type DeleteLanguageFormData = z.infer<typeof deleteLanguageSchema>
