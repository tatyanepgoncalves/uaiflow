import { z } from 'zod'

export const chunkTypeEnum = z.enum([
  'COLLOCATION',
  'IDIOM',
  'PHRASAL VERB',
  'FIXED PHRASE',
  'CHUNK',
])

export const createAIChunksFormSchema = z.object({
  cefrLevels: z
    .array(z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']))
    .min(1, 'Selecione pelo menos um nível CEFR.'),
  quantity: z.coerce
    .number()
    .int()
    .positive('A quantidade deve ser maior que zero.'),
  topics: z
    .array(
      z.object({
        context: z.string().trim().min(1, 'O contexto é obrigatório.'),
        topic: z.string().trim().min(1, 'O assunto é obrigatório.'),
      })
    )
    .min(1, 'Adicione pelo menos um tópico.'),
  type: z.array(chunkTypeEnum).optional(),
})

export type CreateAIChunksFormData = z.infer<typeof createAIChunksFormSchema>
