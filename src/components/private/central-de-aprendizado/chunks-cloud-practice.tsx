'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useMemo } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { levelBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'

// Mesma chave lida pela página [slug] para navegar entre chunks.
const QUEUE_KEY = 'pending_chunks_slugs'
const CHUNK_PATH = '/central-de-aprendizagem'

interface ChunksCloudPracticeProps {
  completedIds: string[]
  handleSelect?: (chunk: ChunkPracticeItem) => void
  selectedChunk: ChunkPracticeItem | null
  shuffledChunks: ChunkPracticeItem[]
}

/* ------------------------------------------------------------------ */
/* Pílula individual                                                   */
/* ------------------------------------------------------------------ */

interface ChunkPillProps {
  chunk: ChunkPracticeItem
  index: number
  isCompleted: boolean
  isSelected: boolean
  onSelect: (chunk: ChunkPracticeItem) => void
  reduceMotion: boolean
}

function ChunkPill({
  chunk,
  index,
  isCompleted,
  isSelected,
  onSelect,
  reduceMotion,
}: ChunkPillProps) {
  const handleClick = useCallback(() => onSelect(chunk), [chunk, onSelect])

  const levelStyle = levelBadgeStyles[chunk.cefrLevel] || levelBadgeStyles.A1
  const pillClass = cn(
    levelStyle,
    'inline-flex items-center gap-2 rounded-2xl border px-4 py-2 font-medium text-sm sm:text-base'
  )

  return (
    // Animação única de entrada (escalonada). Sem loop infinito:
    // reduz distração, consumo de bateria e respeita prefers-reduced-motion.
    <motion.li
      animate={{ opacity: 1, y: 0 }}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      transition={{
        delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.5),
        duration: 0.3,
      }}
    >
      {isCompleted ? (
        <span
          aria-disabled="true"
          className={cn(
            pillClass,
            'cursor-not-allowed border-dashed line-through opacity-50'
          )}
        >
          <Check aria-hidden className="size-4 shrink-0" />
          {chunk.expression}
          <span className="sr-only">(já praticado)</span>
        </span>
      ) : (
        // Um único elemento interativo: o <Link>. Antes havia <a> dentro de
        // <button> (HTML inválido) e a navegação disparava duas vezes.
        <Link
          className={cn(
            pillClass,
            'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            isSelected && 'shadow-lg ring-2 ring-primary'
          )}
          href={`${CHUNK_PATH}/${encodeURIComponent(chunk.slug)}`}
          onClick={handleClick}
        >
          {chunk.expression}
        </Link>
      )}
    </motion.li>
  )
}

/* ------------------------------------------------------------------ */
/* Nuvem                                                               */
/* ------------------------------------------------------------------ */

export default function ChunksCloudPractice({
  completedIds,
  handleSelect,
  selectedChunk,
  shuffledChunks,
}: ChunksCloudPracticeProps) {
  const reduceMotion = Boolean(useReducedMotion())

  const total = shuffledChunks.length
  const done = useMemo(
    () => shuffledChunks.filter((c) => completedIds.includes(c.id)).length,
    [shuffledChunks, completedIds]
  )
  const percent = total > 0 ? Math.round((done / total) * 100) : 0
  const isAllDone = total > 0 && done === total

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

      <div className="w-full max-w-sm space-y-1.5">
        <div className="flex items-center justify-between text-muted-foreground text-xs">
          <span>{isAllDone ? 'Tudo praticado por hoje' : 'Progresso de hoje'}</span>
          <span className="font-mono">
            {done} / {total}
          </span>
        </div>
        <div
          aria-label="Chunks praticados hoje"
          aria-valuemax={total}
          aria-valuemin={0}
          aria-valuenow={done}
          className="h-1.5 overflow-hidden rounded-full bg-muted"
          role="progressbar"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-primary to-primary-hover transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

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