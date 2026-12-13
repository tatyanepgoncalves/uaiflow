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
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-7 sm:gap-8">
      <header className="to-background relative w-full overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/12 via-violet-500/5 px-5 py-7 text-center shadow-sm sm:px-8 sm:py-8 dark:border-purple-400/20 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 size-64 -translate-x-1/2 rounded-full bg-purple-500/20 blur-3xl dark:bg-violet-500/20"
        />

        <div className="relative flex flex-col items-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-white/80 px-3.5 py-1 text-xs font-semibold text-purple-800 shadow-2xs backdrop-blur-xs dark:border-violet-400/25 dark:bg-zinc-900/80 dark:text-violet-300">
            <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
            <span>Ativação neuro-associativa</span>
          </span>

          <h1 className="font-heading text-foreground text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Nuvem de{' '}
            <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-violet-300">
              chunks diários
            </span>
          </h1>

          <p className="text-muted-foreground mx-auto max-w-xl text-sm leading-relaxed text-pretty sm:text-base">
            Escolha uma expressão para resgatá-la da memória e escrever a sua
            própria frase de contexto.
          </p>

          <p
            aria-live="polite"
            className="text-muted-foreground pt-1 text-xs font-semibold tabular-nums"
          >
            {pending > 0
              ? `${pending} ${pending === 1 ? 'pendente' : 'pendentes'} hoje`
              : 'Tudo praticado por hoje'}
          </p>
        </div>
      </header>

      <ul
        aria-label="Expressões para praticar"
        className="flex w-full flex-wrap items-center justify-center gap-2.5 py-1 sm:gap-3.5"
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
