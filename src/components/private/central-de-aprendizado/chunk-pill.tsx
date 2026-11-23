'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { levelBadgeStyles } from '@/lib/level-badge-styles-cefr'
import { cn } from '@/lib/utils'
import { CHUNK_PATH } from '@/utils/central-de-aprendizagem'

interface ChunkPillProps {
  chunk: ChunkPracticeItem
  index: number
  isCompleted: boolean
  isSelected: boolean
  onSelect: (chunk: ChunkPracticeItem) => void
  reduceMotion: boolean
}

export default function ChunkPill({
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
    'inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-medium sm:text-base'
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
        <Link
          className={cn(
            pillClass,
            'hover:shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg',
            'focus-visible:ring-primary focus-visible:ring-1 focus-visible:outline-none',
            isSelected && 'ring-primary shadow-lg ring-2'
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
