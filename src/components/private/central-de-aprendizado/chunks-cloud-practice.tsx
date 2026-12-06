'use client'

import { useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { QUEUE_KEY } from '@/utils/central-de-aprendizagem'
import ChunkPill from './chunk-pill'

interface ChunksCloudPracticeProps {
  completedIds: string[]
  handleSelect?: (chunk: ChunkPracticeItem) => void
  selectedChunk: ChunkPracticeItem | null
  shuffledChunks: ChunkPracticeItem[]
}

export default function ChunksCloudPractice({
  completedIds,
  handleSelect,
  selectedChunk,
  shuffledChunks,
}: ChunksCloudPracticeProps) {
  const reduceMotion = Boolean(useReducedMotion())

  const handleSelectChunk = useCallback(
    (chunk: ChunkPracticeItem) => {
      // Fila de pendentes para as setas e o "Próximo" da página [slug]
      const pendingSlugs = shuffledChunks
        .filter((item) => !completedIds.includes(item.id))
        .map((item) => item.slug)

      try {
        sessionStorage.setItem(QUEUE_KEY, JSON.stringify(pendingSlugs))
      } catch {
        // sessionStorage indisponível (modo privado): segue sem fila
      }

      handleSelect?.(chunk)
    },
    [completedIds, handleSelect, shuffledChunks]
  )

  const pending = shuffledChunks.length - completedIds.length

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8">
      <header className="space-y-3 text-center">
        <span className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Ativação neuro-associativa
        </span>
        <h1 className="font-heading text-heading-primary text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Nuvem de chunks diários
        </h1>
        <p className="text-description-primary mx-auto max-w-xl text-sm text-pretty sm:text-base">
          Escolha uma expressão para resgatá-la de memória e escrever sua
          própria frase de contexto.
        </p>
        <p aria-live="polite" className="text-text-tertiary text-xs">
          {pending > 0
            ? `${pending} ${pending === 1 ? 'pendente' : 'pendentes'} hoje`
            : 'Tudo praticado por hoje'}
        </p>
      </header>

      <ul
        aria-label="Expressões para praticar"
        className="flex w-full flex-wrap items-center justify-center gap-3 py-2"
      >
        {shuffledChunks.map((chunk, index) => (
          <ChunkPill
            chunk={chunk}
            index={index}
            isCompleted={completedIds.includes(chunk.id)}
            isSelected={selectedChunk?.id === chunk.id}
            key={chunk.id}
            onSelect={handleSelectChunk}
            reduceMotion={reduceMotion}
          />
        ))}
      </ul>
    </div>
  )
}
