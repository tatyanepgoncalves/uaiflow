import { z } from 'zod'

export const createSentenceSchema = z.object({
  audioUrl: z.string().url().nullable(), // Opcional caso envie áudio de shadowing
  userInput: z.string().min(3, 'A frase deve conter pelo menos 3 caracteres.'),
})

export type CreateSentenceData = z.infer<typeof createSentenceSchema>

