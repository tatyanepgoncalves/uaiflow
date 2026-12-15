import { z } from 'zod'

const mediaTypeSchema = z.enum([
  'SONG',
  'MOVIE',
  'SERIES',
  'SOAP_OPERA',
  'VIDEO',
])

const mediaUrlSchema = z
  .string()
  .url('Informe um link válido.')
  .max(2048, 'O link não pode ultrapassar 2048 caracteres.')
  .refine((value) => ['http:', 'https:'].includes(new URL(value).protocol), {
    message: 'O link deve usar HTTP ou HTTPS.',
  })

export const extractAiChunksParamsSchema = z.object({
  userContextSlug: z.string().min(1),
})

export const extractAiChunksBodySchema = z.object({
  quantity: z.number().int().min(1).max(5).default(5),
  observation: z.array(z.string().trim().min(1).max(500)).max(10).optional(),
  source: z.discriminatedUnion('type', [
    z.object({
      type: z.literal('TRANSCRIPT'),
      transcript: z
        .string()
        .trim()
        .min(1, 'Informe a transcrição ou trecho do conteúdo.')
        .max(30_000, 'A transcrição não pode ultrapassar 30000 caracteres.'),
      mediaTitle: z.string().trim().min(1).max(200).optional(),
      mediaType: mediaTypeSchema.optional(),
    }),
    z.object({
      type: z.literal('LINK'),
      url: mediaUrlSchema,
      mediaTitle: z.string().trim().min(1).max(200).optional(),
      mediaType: mediaTypeSchema.optional(),
      chapter: z.string().trim().min(1).max(200).optional(),
    }),
    z.object({
      type: z.literal('CHAPTER'),
      mediaTitle: z.string().trim().min(1).max(200),
      mediaType: z.enum(['SERIES', 'SOAP_OPERA']),
      chapter: z.string().trim().min(1).max(200),
      season: z.number().int().positive().optional(),
      episode: z.number().int().positive().optional(),
    }),
  ]),
})

export type ExtractAiChunksParams = z.infer<typeof extractAiChunksParamsSchema>

export type ExtractAiChunksBodyForm = z.infer<typeof extractAiChunksBodySchema>
