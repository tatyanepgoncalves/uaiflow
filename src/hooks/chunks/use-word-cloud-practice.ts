import { Language } from '@/types/types'
import type React from 'react'
import { useMemo, useState } from 'react'

export interface ChunkPracticeItem {
  associativePhoneticMethod: string
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  contextExamples: string[] | null
  exampleSentence: string
  expression: string
  id: string
  meaning: string
  type: string
  audioUrl: string | null
  language: Language
}

interface UseWordCloudPracticeProps {
  chunks: ChunkPracticeItem[]
  onCompleteChunk?: (chunkId: string, userInput: string) => void
}

export default function useWordCloudPractice({
  chunks,
  onCompleteChunk,
}: UseWordCloudPracticeProps) {
  const [selectedChunk, setSelectedChunk] = useState<ChunkPracticeItem | null>(
    null
  )
  const [completedIds, setCompletedIds] = useState<string[]>([])
  const [userInput, setUserInput] = useState('')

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

  const handlePracticeSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!(selectedChunk && userInput.trim())) {
      return
    }

    if (onCompleteChunk) {
      onCompleteChunk(selectedChunk.id, userInput)
    }

    setCompletedIds((prev) => [...prev, selectedChunk.id])
    setSelectedChunk(null)
    setUserInput('')
  }

  return {
    completedIds,
    handlePracticeSubmit,
    handleSelect,
    selectedChunk,
    setCompletedIds,
    setSelectedChunk,
    setUserInput,
    shuffledChunks,
    userInput,
  }
}
