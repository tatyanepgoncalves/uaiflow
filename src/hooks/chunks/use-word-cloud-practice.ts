import type React from 'react'
import { useMemo, useState } from 'react'
import type { CEFRLevel } from '@/types/uaiFlow'
import useCreateSentence from './use-create-sentence'

export interface ChunkPracticeItem {
  cefrLevel: CEFRLevel
  contextExamples: string[] | null
  explanationContext: string
  expression: string
  id: string
  meaning: string
  slug: string
}

interface UseWordCloudPracticeProps {
  chunks: ChunkPracticeItem[]
  onCompleteChunk?: (chunkSlug: string, userInput: string) => void
}

// Fisher–Yates: embaralhamento uniforme.
// `sort(() => Math.random() - 0.5)` é enviesado e não é estável.
function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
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

  // Só reembaralha quando a lista de chunks realmente muda
  // (depende de `chunks` estar memoizado em useCloudChunks).
  const shuffledChunks = useMemo(() => shuffle(chunks), [chunks])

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
