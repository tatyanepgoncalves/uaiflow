import { motion } from 'framer-motion'
import Link from 'next/link'
import type { MouseEvent } from 'react'
import { useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { levelBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'

interface ChunksCloudProps {
  completedIds: string[]
  handleSelect?: (chunk: ChunkPracticeItem) => void
  selectedChunk: ChunkPracticeItem | null
  shuffledChunks: ChunkPracticeItem[]
}

export default function ChunksCloud({
  shuffledChunks,
  selectedChunk,
  completedIds,
  handleSelect,
}: ChunksCloudProps) {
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

  return (
    <div className="flex min-h-85 w-full flex-1 flex-wrap items-center justify-center gap-2 p-4 sm:gap-4 md:min-h-100">
      {shuffledChunks.map((chunk, index) => {
        const isCompleted = completedIds.includes(chunk.id)
        const isSelected = selectedChunk?.id === chunk.id
        const styleClass =
          levelBadgeStyles[chunk.cefrLevel] || levelBadgeStyles.A1

        return (
          <motion.div
            animate={{
              opacity: isCompleted ? 0.4 : 1,
              scale: isSelected ? 1.1 : 1,
              y: [0, index % 2 === 0 ? -4 : 4, 0],
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            key={chunk.id}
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
              aria-disabled={isCompleted}
              className={cn(
                'group relative flex cursor-pointer select-none items-center gap-2 rounded-full border',
                styleClass
              )}
              data-chunk-id={chunk.id}
              href={`/aprendizagem/${encodeURIComponent(chunk.slug)}`}
              onClick={handleChunkClick}
            >
              <span>{chunk.expression}</span>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
