import type { SourceType } from '../components/dialogs/extract-chunks/types'
import { MEDIA_TYPES } from '../components/dialogs/extract-chunks/types'

export function getMediaType(value: string | null, sourceType: SourceType) {
  if (value === null) {
    return sourceType === 'CHAPTER' ? null : ''
  }

  const mediaType = MEDIA_TYPES.find((option) => option.value === value)?.value

  if (
    sourceType === 'CHAPTER' &&
    mediaType !== 'SERIES' &&
    mediaType !== 'SOAP_OPERA'
  ) {
    return null
  }

  return mediaType ?? null
}
