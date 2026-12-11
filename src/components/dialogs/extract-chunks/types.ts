import type { ExtractAiChunksBodyForm } from '@/schemas/ia/extract-chunks-schema'

export const SOURCE_TYPES = [
  { value: 'TRANSCRIPT', label: 'Transcrição ou trecho' },
  { value: 'LINK', label: 'Link público' },
  { value: 'CHAPTER', label: 'Série ou novela' },
] as const

export const MEDIA_TYPES = [
  { value: 'SONG', label: 'Música' },
  { value: 'MOVIE', label: 'Filme' },
  { value: 'SERIES', label: 'Série' },
  { value: 'SOAP_OPERA', label: 'Novela' },
  { value: 'VIDEO', label: 'Vídeo' },
] as const

export const CHAPTER_MEDIA_TYPES = [
  { value: 'SERIES', label: 'Série' },
  { value: 'SOAP_OPERA', label: 'Novela' },
] as const

export const OBSERVATION_LINE_SEPARATOR = /\r?\n/u

export type SourceType = (typeof SOURCE_TYPES)[number]['value']
export type MediaType = (typeof MEDIA_TYPES)[number]['value']
export type Source = ExtractAiChunksBodyForm['source']
