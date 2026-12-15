import type { FormEvent } from 'react'
import { useState } from 'react'
import type { Sentences } from '@/types/sentences'
import useChunkDetail from '../chunks/use-chunk-detail'
import useCreateSentence from '../chunks/use-create-sentence'
import useSentenceCorrection from './use-sentence-correction'

interface UseChunkPracticeProps {
  slug: string
}

export default function useChunkPractice({ slug }: UseChunkPracticeProps) {
  const { chunkDetail, isErrorChunk, isLoadingChunk } = useChunkDetail(slug)
  const { form, onSubmit } = useCreateSentence()

  const [localCorrection, setLocalCorrection] = useState<Sentences | null>(null)
  const [createdSentenceId, setCreatedSentenceId] = useState<string | null>(
    null
  )

  const { correction, isLoadingCorrection } = useSentenceCorrection({
    sentenceId: createdSentenceId,
  })

  const activeCorrection = correction || localCorrection

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    await form.handleSubmit(async (data) => {
      const response = await onSubmit(slug, data)

      if (response !== false && response.success) {
        setLocalCorrection(response.evaluation)

        const sentenceId =
          response.evaluation.sentenceId || response.evaluation.id
        if (sentenceId) {
          setCreatedSentenceId(sentenceId)
        }

        form.reset()
      }
    })(event)
  }

  return {
    activeCorrection,
    chunkDetail,
    correction,
    createdSentenceId,
    form,
    handleFormSubmit,
    isErrorChunk,
    isLoadingChunk,
    isLoadingCorrection,
    localCorrection,
    onSubmit,
    setCreatedSentenceId,
    setLocalCorrection,
  }
}
