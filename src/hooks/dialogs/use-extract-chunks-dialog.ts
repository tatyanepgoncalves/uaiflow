import type { ChangeEvent, FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { buildSource } from '@/components/dialogs/extract-chunks/build-source'
import { getMediaType } from '@/components/dialogs/extract-chunks/get-media-type'
import type {
  MediaType,
  SourceType,
} from '@/components/dialogs/extract-chunks/types'
import {
  OBSERVATION_LINE_SEPARATOR,
  SOURCE_TYPES,
} from '@/components/dialogs/extract-chunks/types'
import { extractAiChunksBodySchema } from '@/schemas/ia/extract-chunks-schema'
import useExtractChunks from '../chunks/use-extract-chunks'

interface UseExtractChunksDialogProps {
  userContextSlug: string
}

export default function useExtractChunksDialog({
  userContextSlug,
}: UseExtractChunksDialogProps) {
  const [open, setOpen] = useState(false)

  const [sourceType, setSourceType] = useState<SourceType>('TRANSCRIPT')
  const [quantity, setQuantity] = useState('5')
  const [observationsText, setObservationsText] = useState('')
  const [transcript, setTranscript] = useState('')
  const [url, setUrl] = useState('')
  const [mediaTitle, setMediaTitle] = useState('')
  const [mediaType, setMediaType] = useState<MediaType | ''>('')
  const [chapter, setChapter] = useState('')
  const [season, setSeason] = useState('')
  const [episode, setEpisode] = useState('')
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({})
  const { extractChunks, mutation } = useExtractChunks(userContextSlug)

  const observationError = Object.entries(validationErrors).find(
    ([path]) => path === 'observation' || path.startsWith('observation.')
  )?.[1]

  useEffect(() => {
    if (!mutation.isSuccess) {
      return
    }

    setOpen(false)
    setSourceType('TRANSCRIPT')
    setQuantity('5')
    setObservationsText('')
    setTranscript('')
    setUrl('')
    setMediaTitle('')
    setMediaType('')
    setChapter('')
    setSeason('')
    setEpisode('')
    setValidationErrors({})
  }, [mutation.isSuccess])

  function clearValidationErrors() {
    setValidationErrors({})
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const observation = observationsText
      .split(OBSERVATION_LINE_SEPARATOR)
      .map((value) => value.trim())
      .filter((value) => value.length > 0)
    const result = extractAiChunksBodySchema.safeParse({
      quantity: Number(quantity),
      ...(observation.length > 0 ? { observation } : {}),
      source: buildSource({
        chapter,
        episode,
        mediaTitle,
        mediaType,
        season,
        sourceType,
        transcript,
        url,
      }),
    })

    if (!result.success) {
      setValidationErrors(
        result.error.issues.reduce<Record<string, string>>((errors, issue) => {
          errors[issue.path.join('.')] = issue.message
          return errors
        }, {})
      )
      return
    }

    clearValidationErrors()
    extractChunks(result.data)
  }

  function handleSourceTypeChange(value: string | null) {
    const selectedSourceType = SOURCE_TYPES.find(
      (option) => option.value === value
    )?.value

    if (!selectedSourceType) {
      return
    }

    setSourceType(selectedSourceType)
    setMediaType(selectedSourceType === 'CHAPTER' ? 'SERIES' : '')
    clearValidationErrors()
  }

  function handleMediaTypeChange(value: string | null) {
    const selectedMediaType = getMediaType(value, sourceType)

    if (selectedMediaType === null) {
      return
    }

    setMediaType(selectedMediaType)
    clearValidationErrors()
  }

  function handleQuantityChange(event: ChangeEvent<HTMLInputElement>) {
    setQuantity(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleObservationsChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setObservationsText(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleTranscriptChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setTranscript(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleUrlChange(event: ChangeEvent<HTMLInputElement>) {
    setUrl(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleMediaTitleChange(event: ChangeEvent<HTMLInputElement>) {
    setMediaTitle(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleChapterChange(event: ChangeEvent<HTMLInputElement>) {
    setChapter(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleSeasonChange(event: ChangeEvent<HTMLInputElement>) {
    setSeason(event.currentTarget.value)
    clearValidationErrors()
  }

  function handleEpisodeChange(event: ChangeEvent<HTMLInputElement>) {
    setEpisode(event.currentTarget.value)
    clearValidationErrors()
  }

  return {
    handleChapterChange,
    handleSeasonChange,
    handleEpisodeChange,
    handleTranscriptChange,
    handleUrlChange,
    handleMediaTitleChange,
    handleQuantityChange,
    handleObservationsChange,
    open,
    setOpen,
    sourceType,
    setSourceType,
    quantity,
    setQuantity,
    transcript,
    setTranscript,
    observationsText,
    setObservationsText,
    url,
    setUrl,
    mediaTitle,
    setMediaTitle,
    mediaType,
    setMediaType,
    chapter,
    setChapter,
    season,
    setSeason,
    episode,
    setEpisode,
    validationErrors,
    setValidationErrors,
    extractChunks,
    mutation,
    observationError,
    clearValidationErrors,
    handleMediaTypeChange,
    handleSourceTypeChange,
    handleSubmit,
  }
}
