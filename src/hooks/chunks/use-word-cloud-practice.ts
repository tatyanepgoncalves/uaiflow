import type React from 'react'
import { useMemo, useState } from 'react'
import type { Language } from '@/types/types'
import type { CEFRLevel } from '@/types/uaiFlow'
import useCreateSentence from './use-create-sentence'

export interface ChunkPracticeItem {
  associativePhoneticMethod: string
  audioUrl: string | null
  cefrLevel: CEFRLevel
  contextExamples: string[] | null
  exampleSentence: string
  expression: string
  id: string
  language: Language
  meaning: string
  slug: string
  type: string
}

interface UseWordCloudPracticeProps {
  chunks: ChunkPracticeItem[]
  onCompleteChunk?: (chunkSlug: string, userInput: string) => void
}

export default function useWordCloudPractice({
  chunks,
  onCompleteChunk,
}: UseWordCloudPracticeProps) {
  const [selectedChunk, setSelectedChunk] = useState<ChunkPracticeItem | null>(
    null
  )
  const [completedIds, setCompletedIds] = useState<string[]>([])
  const [userInput, setUserInputState] = useState('')
  const { form, onSubmit } = useCreateSentence()

  // Embaralha levemente as posições para criar o efeito orgânico de nuvem
  const shuffledChunks = useMemo(
    () => [...chunks].sort(() => Math.random() - 0.5),
    [chunks]
  )

  const handleSelect = (chunk: ChunkPracticeItem) => {
    if (completedIds.includes(chunk.id)) {
      return
    }
    setSelectedChunk(chunk)
    setUserInput('')
  }

  const setUserInput = (input: string) => {
    setUserInputState(input)
    form.setValue('userInput', input)
  }

  const handlePracticeSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!selectedChunk) {
      return
    }

    form.setValue('userInput', userInput)

    await form.handleSubmit(async (data) => {
      const isCreated = await onSubmit(selectedChunk.slug, data)
      if (!isCreated) {
        return
      }

      onCompleteChunk?.(selectedChunk.slug, data.userInput)
      setCompletedIds((prev) =>
        prev.includes(selectedChunk.id) ? prev : [...prev, selectedChunk.id]
      )
      setSelectedChunk(null)
      setUserInput('')
    })(e)
  }

  return {
    completedIds,
    handlePracticeSubmit,
    handleSelect,
    isCreating: form.formState.isSubmitting,
    selectedChunk,
    setCompletedIds,
    setSelectedChunk,
    setUserInput,
    shuffledChunks,
    userInput,
  }
}
