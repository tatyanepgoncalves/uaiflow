import { z } from 'zod'

export const microCollocationSchema = z.object({
  category: z.string().optional(),
  example: z
    .string()
    .trim()
    .min(1, 'O exemplo da microcolocação é obrigatório.'),
  frequency: z
    .string()
    .trim()
    .min(1, 'A frequência da microcolocação é obrigatória.'),
  pattern: z
    .string()
    .trim()
    .min(1, 'O padrão da microcolocação é obrigatório.'),
})

export type MicroCollocationForm = z.infer<typeof microCollocationSchema>

export const createAiChunksSchema = z.object({
  cefrLevelValue: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).optional(),
  expression: z.string().optional(),
  type: z
    .enum(['COLLOCATION', 'IDIOM', 'PHRASAL VERB', 'FIXED PHRASE'])
    .optional()
    .default('COLLOCATION'),
})

export type CreateAIChunksForm = z.infer<typeof createAiChunksSchema>

export const autocompleteChunksSchema = z.object({
  cefrLevelValue: z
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
    .string()
    .trim()
    .min(1, 'O método fonético associativo é obrigatório.'),
  cefrLevel: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  commonMistake: z.string().nullable(),
  contextExamples: z.array(z.string()).nullable(),
  exampleSentence: z
    .string()
    .trim()
    .min(1, 'A sentença de exemplo é obrigatória.'),
  explanationContext: z
    .string()
    .trim()
    .min(1, 'A explicação contextual é obrigatória.'),
  expression: z.string().trim().min(1, 'A expressão é obrigatória.'),
  grammarPattern: z.string().nullable(),
  isSeparable: z.boolean(),
  languageId: z.string().uuid('O ID do idioma é inválido.'),
  meaning: z.union([
    z.array(z.string().trim().min(1, 'Informe um significado.')).min(1),
    z.string().trim().min(1, 'O significado é obrigatório.'),
  ]),
  microCollocations: z.array(microCollocationSchema).nullable(),
  slug: z.string().trim().min(1, 'O slug é obrigatório.'),
  type: z.enum([
    'COLLOCATION',
    'IDIOM',
    'PHRASAL VERB',
    'FIXED PHRASE',
    'CHUNK',
  ]),
  usageContext: z.string().nullable(),
  visuospatialAnchor: z.string().nullable(),
})

export type CreateChunkForm = z.infer<typeof createChunkSchema>

export const generateChunkSchema = z.object({
  observation: z.array(z.string().trim().min(1).max(500)).max(10).optional(),
})

export type GenerateChunkForm = z.infer<typeof generateChunkSchema>
