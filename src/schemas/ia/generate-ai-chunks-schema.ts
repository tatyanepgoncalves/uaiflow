import { z } from 'zod'

export const generatedAiChunkSchema = z.object({
  associativePhoneticMethod: z.string(),
  cefrLevel: z.string().optional(),
  commonMistake: z.string().optional(),
  contextExamples: z.array(z.string()),
  definition: z.string().optional(), // Corresponde a 'explanationContext'
  exampleSentence: z.string(),
  grammarPattern: z.string().optional(),
  ptMeaning: z.string(), // Corresponde a 'meaning'
  text: z.string(), // Corresponde a 'expression'
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .default('COLLOCATION'),
})

export const generatedAiChunksSchema = z
  .array(generatedAiChunkSchema)
  .min(1, 'A IA não retornou chunks para este tema.')

export type GeneratedAiChunk = z.infer<typeof generatedAiChunkSchema>

export const generateAiChunksSchema = z.object({
  topic: z
    .array(
      z.string().min(2, 'Cada tema/assunto deve ter pelo menos 2 caracteres.')
    )
    .min(1, 'Informe um ou mais tema/assunto para a IA gerar os chunks.'),
  userContextId: z
    .string()
    .uuid({ message: 'O ID do contexto do usuário é obrigatório.' }),
})

export type GenerateAIChunksForm = z.infer<typeof generateAiChunksSchema>
