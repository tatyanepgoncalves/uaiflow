import type { MediaType, Source, SourceType } from './types'

interface BuildSourceOptions {
  chapter: string
  episode: string
  mediaTitle: string
  mediaType: MediaType | ''
  season: string
  sourceType: SourceType
  transcript: string
  url: string
}

export function buildSource({
  chapter,
  episode,
  mediaTitle,
  mediaType,
  season,
  sourceType,
  transcript,
  url,
}: BuildSourceOptions): Source {
  const cleanMediaTitle = mediaTitle.trim() || undefined

  if (sourceType === 'TRANSCRIPT') {
    return {
      type: 'TRANSCRIPT',
      transcript,
      mediaTitle: cleanMediaTitle,
      mediaType: mediaType || undefined,
    }
  }

  if (sourceType === 'LINK') {
    return {
      type: 'LINK',
      url,
      mediaTitle: cleanMediaTitle,
      mediaType: mediaType || undefined,
      chapter: chapter.trim() || undefined,
    }
  }

  return {
    type: 'CHAPTER',
    mediaTitle,
    mediaType: mediaType === 'SOAP_OPERA' ? 'SOAP_OPERA' : 'SERIES',
    chapter,
    season: season ? Number(season) : undefined,
    episode: episode ? Number(episode) : undefined,
  }
}
