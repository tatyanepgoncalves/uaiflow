import { z } from 'zod'

export const createAiChunksSchema = z.object({
  cefrLevelTarget: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).optional(),
  expression: z.string().optional(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE'])
    .optional()
    .default('COLLOCATION'),
})

export type CreateAIChunksForm = z.infer<typeof createAiChunksSchema>

export const autocompleteChunksSchema = z.object({
  cefrLevelTarget: z
    .enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
    .default('A2')
    .optional(),
  expression: z.string().trim().min(1, 'A expressão é obrigatória.'),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE', 'CHUNK'])
    .optional()
    .default('COLLOCATION'),
})

export type AutocompleteChunksForm = z.infer<typeof autocompleteChunksSchema>

export const createChunkSchema = z.object({

  associativePhoneticMethod: z
    .string({
      message: 'O método fonético associativo é obrigatório.',
    })
    .trim()
    .min(1, 'O método fonético associativo é obrigatório.'), // Método fonético associativo para falar a expressão
  cefrLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']), // Nivel da expressão
  commonMistake: z.string({ message: 'O erro comum é opcional.' }).optional(), // Erro comum de uso da expressão
  
  contextExamples: z.array(z.string()).optional(), // Exemplos de frases com a expressão de acordo com o contexto
  createdByAiForUserId: z.string().uuid().optional(),
  exampleSentence: z
    .string({
      message: 'A sentença de exemplo é obrigatória.',
    })
    .trim()
    .min(1, 'A sentença de exemplo é obrigatória.'),
  explanationContext: z
    .string({
      message: 'A explicação contextual é obrigatória.',
    })
    .trim()
    .min(1, 'A explicação contextual é obrigatória.'), 
  expression: z
    .string({ message: 'A expressão é obrigatória.' })
    .trim()
    .min(1, 'A expressão é obrigatória.'), // Expressão
  grammarPattern: z
    .string({ message: 'O padrão gramatical é opcional.' })
    .optional(), // Padrão gramatical
  languageId: z.string().uuid({ message: 'O ID do idioma é obrigatório.' }),
  meaning: z
    .string({ message: 'O significado é obrigatório.' })
    .trim()
    .min(1, 'O significado é obrigatório.'), // Significado da expressão
  slug: z
    .string({ message: 'O slug é obrigatório.' })
    .trim()
    .min(1, 'O slug é obrigatório.'), 
    
  type: z.enum([
    'COLLOCATION',
    'IDIOM',
    'PHRASAL VERB',
    'FIXED PHRASE',
    'CHUNK',
  ]), // Tipo da expressão
})

export type CreateChunkForm = z.infer<typeof createChunkSchema>
