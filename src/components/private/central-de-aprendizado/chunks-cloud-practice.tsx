'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type MouseEvent, useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { levelBadgeStyles } from '@/lib/level-badge-styles-cefr'

interface ChunksCloudPracticeProps {
  completedIds: string[]
  handleSelect?: (chunk: ChunkPracticeItem) => void
  selectedChunk: ChunkPracticeItem | null
  shuffledChunks: ChunkPracticeItem[]
}

export default function ChunksCloudPractice({
  completedIds,
  selectedChunk,
  shuffledChunks,
  handleSelect,
}: ChunksCloudPracticeProps) {
  const router = useRouter()

  const handleChunkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const chunk = shuffledChunks.find(
        (item) => item.id === event.currentTarget.dataset.chunkId
      )

      if (!chunk) {
        return
      }
      if (completedIds.includes(chunk.id)) {
        event.preventDefault()
        return
      }

      handleSelect?.(chunk)
    },
    [completedIds, handleSelect, shuffledChunks]
  )

  const handleViewChunkDetail = useCallback(
    (slug: string) => {
      const cleanSlug = slug.trim().toLowerCase()
      router.push(`/central-de-aprendizagem/${encodeURIComponent(cleanSlug)}`)
    },
    [router]
  )

  const handleChunkDetailClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const slug = event.currentTarget.dataset.chunkSlug

      if (!slug) {
        return
      }

      handleViewChunkDetail(slug)
    },
    [handleViewChunkDetail]
  )



  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-30rem)] w-full max-w-6xl flex-col justify-between p-6 lg:min-h-[calc(100vh-20rem)]">
      {/* Cabeçalho de Orientação */}
      <div className="mb-8 space-y-2 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 font-semibold text-purple-700 text-xs uppercase tracking-wider dark:bg-purple-950/50 dark:text-purple-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Ativação Neuro-Associativa</span>
        </div>
        <h1 className="font-extrabold text-3xl text-zinc-900 sm:text-4xl dark:text-white">
          Nuvem de Chunks Diários
        </h1>
        <p className="mx-auto max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
          Selecione uma expressão em destaque na nuvem para iniciar o resgate
          ativo e construir sua frase de contexto.
        </p>
      </div>

      {/* ÁREA DA NUVEM DE PALAVRAS */}
      <div className="flex min-h-80 flex-1 flex-wrap items-center justify-center gap-3 p-8 backdrop-blur-sm sm:gap-4">
        {shuffledChunks.map((chunk, index) => {
          const isCompleted = completedIds.includes(chunk.id)
          const isSelected = selectedChunk?.id === chunk.id
          const styleClass =
            levelBadgeStyles[chunk.cefrLevel] || levelBadgeStyles.A1

          return (
            <motion.button
              animate={{
                opacity: isCompleted ? 0.4 : 1,
                scale: isSelected ? 1.1 : 1,
                y: [0, index % 2 === 0 ? -4 : 4, 0],
              }}
              className={`group relative flex cursor-pointer select-none items-center gap-2 rounded-2xl border transition-all duration-300 ${styleClass} ${
                isCompleted
                  ? 'cursor-not-allowed border-zinc-300 line-through opacity-40 dark:border-zinc-800'
                  : 'hover:shadow-lg hover:shadow-purple-500/10'
              } ${isSelected ? 'shadow-xl ring-2 ring-purple-500' : ''}`}
              disabled={isCompleted}
              initial={{ opacity: 0, scale: 0.8 }}
              key={chunk.id}
              onClick={handleChunkDetailClick}
              transition={{
                scale: { duration: 0.2 },
                y: {
                  duration: 3 + (index % 3),
                  ease: 'easeInOut',
                  repeat: Number.POSITIVE_INFINITY,
                },
              }}
              whileHover={isCompleted ? {} : { scale: 1.08, zIndex: 10 }}
            >
              <Link
                data-chunk-id={chunk.id}
                href={`/central-de-aprendizagem/${encodeURIComponent(chunk.slug)}`}
                onClick={handleChunkClick}
              >
                <span>{chunk.expression}</span>
              </Link>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
