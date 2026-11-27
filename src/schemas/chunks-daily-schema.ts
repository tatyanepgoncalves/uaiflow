import { z } from 'zod'

export const AI_CHUNK_TYPES = [
  'COLLOCATION',
  'IDIOM',
  'PHRASAL VERB',
  'FIXED PHRASE',
  'CHUNK',
] as const

export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

export const MAX_YOUTUBE_LINKS = 3
export const MAX_TEXT_LENGTH = 50_000
export const MAX_PROMPT_LENGTH = 4000

const chunkTypeEnum = z.enum(AI_CHUNK_TYPES)
const cefrLevelEnum = z.enum(CEFR_LEVELS)

const YOUTUBE_HOSTS = [
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
]
const youtubeVideoPathPattern = /^\/(?<kind>embed|live|shorts)\/[^/]+/u

function isValidYoutubeUrl(value: string): boolean {
  if (!URL.canParse(value)) {
    return false
  }

  const url = new URL(value)
  if (url.protocol !== 'https:' || !YOUTUBE_HOSTS.includes(url.hostname)) {
    return false
  }

  if (url.hostname.endsWith('youtu.be')) {
    return url.pathname.length > 1
  }

  return (
    (url.pathname === '/watch' && Boolean(url.searchParams.get('v'))) ||
    youtubeVideoPathPattern.test(url.pathname)
  )
}

/** Um link por linha (ou separado por espaço); remove vazios e repetidos. */
export function parseYoutubeLinks(raw: string): string[] {
  return Array.from(new Set(raw.split(/\s+/u).filter(Boolean)))
}

const cefrLevelsField = z
  .array(cefrLevelEnum)
  .min(1)
  .max(CEFR_LEVELS.length)
  .refine((levels) => new Set(levels).size === levels.length, {
    message: 'Os níveis CEFR não podem se repetir.',
  })
  .optional()

const chunkTypesField = z
  .array(chunkTypeEnum)
  .min(1)
  .max(AI_CHUNK_TYPES.length)
  .refine((types) => new Set(types).size === types.length, {
    message: 'Os tipos de chunk não podem se repetir.',
  })
  .optional()

const customPromptField = z
  .string()
  .trim()
  .max(
    MAX_PROMPT_LENGTH,
    `A instrução deve ter no máximo ${MAX_PROMPT_LENGTH} caracteres.`
  )

export const formSchema = z
  .object({
    cefrLevels: cefrLevelsField,
    chunkTypes: chunkTypesField,
    customPrompt: customPromptField,
    text: z
      .string()
      .max(
        MAX_TEXT_LENGTH,
        `O texto deve ter no máximo ${MAX_TEXT_LENGTH.toLocaleString('pt-BR')} caracteres.`
      ),
    youtubeLinks: z.string(),
  })
  .superRefine((data, ctx) => {
    const links = parseYoutubeLinks(data.youtubeLinks)

    if (links.length > MAX_YOUTUBE_LINKS) {
      ctx.addIssue({
        code: 'custom',
        message: `Informe no máximo ${MAX_YOUTUBE_LINKS} vídeos.`,
        path: ['youtubeLinks'],
      })
    } else if (links.some((link) => !isValidYoutubeUrl(link))) {
      ctx.addIssue({
        code: 'custom',
        message:
          'Todos os links devem ser HTTPS válidos de vídeo do YouTube (um por linha).',
        path: ['youtubeLinks'],
      })
    }
  })

export type GenerateChunksFormValues = z.infer<typeof formSchema>

/** Somente o que é seguro lembrar entre sessões (nunca o texto nem os links). */
export const persistedSettingsSchema = z.object({
    cefrLevels: cefrLevelsField,
    chunkTypes: chunkTypesField,
    customPrompt: customPromptField,
  }).partial()