'use client'

import { useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import ChunkPill from './chunk-pill'
import { QUEUE_KEY } from '@/utils/central-de-aprendizagem'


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
      // Salva a fila de pendentes para as setas/“Próximo” da página [slug].
      // (A página já lia essa chave, mas nada a gravava.)
      const pendingSlugs = shuffledChunks
        .filter((item) => !completedIds.includes(item.id))
        .map((item) => item.slug)

      try {
        sessionStorage.setItem(QUEUE_KEY, JSON.stringify(pendingSlugs))
      } catch {
        // sessionStorage indisponível (modo privado, etc.): segue sem fila.
      }

      handleSelect?.(chunk)
    },
    [completedIds, handleSelect, shuffledChunks]
  )

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8">
      <header className="space-y-3 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 font-semibold text-purple-700 text-xs dark:bg-purple-950/50 dark:text-purple-300">
          <Sparkles aria-hidden className="size-3.5" />
          Ativação neuro-associativa
        </span>
        <h1 className="text-balance font-extrabold text-3xl text-zinc-900 sm:text-4xl dark:text-white">
          Nuvem de chunks diários
        </h1>
        <p className="mx-auto max-w-xl text-pretty text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
          Escolha uma expressão para resgatá-la de memória e escrever sua
          própria frase de contexto.
        </p>
      </header>

      <ul
        aria-label="Expressões para praticar"
        className="flex w-full flex-wrap content-center items-center justify-center gap-3 py-2 sm:gap-4"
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