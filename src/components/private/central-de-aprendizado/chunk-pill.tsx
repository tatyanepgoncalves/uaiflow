'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { CEFR_TONE, CEFR_TONE_FALLBACK } from '@/lib/cefr-tone'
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

  // cefrLevel pode ser nulo no backend
  const level = chunk.cefrLevel
  const levelTone = CEFR_TONE[level] ?? CEFR_TONE_FALLBACK

  const pillClass =
    'inline-flex items-center gap-2 rounded-full py-2 pr-4 pl-2 text-sm font-medium sm:text-base'

  const levelBadge = level ? (
    <span
      aria-hidden="true"
      className={cn(
        'rounded-full px-2 py-0.5 text-[10px] font-bold',
        levelTone
      )}
    >
      {level}
    </span>
  ) : null

  return (
    // Animação de entrada única e escalonada, sem loop infinito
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
            'bg-surface-container-low text-text-tertiary cursor-not-allowed line-through'
          )}
        >
          <Check aria-hidden="true" className="ml-1 size-4 shrink-0" />
          {chunk.expression}
          <span className="sr-only">(já praticado)</span>
        </span>
      ) : (
        <Link
          aria-current={isSelected ? 'true' : undefined}
          className={cn(
            pillClass,
            'text-heading-primary focus-visible:ring-ring transition-colors outline-none focus-visible:ring-2',
            isSelected
              ? 'bg-primary-100 dark:bg-secondary-600/30'
              : 'bg-card hover:bg-surface-container'
          )}
          href={`${CHUNK_PATH}/${encodeURIComponent(chunk.slug)}`}
          onClick={handleClick}
        >
          {levelBadge}
          {chunk.expression}
          {level ? <span className="sr-only">(nível {level})</span> : null}
        </Link>
      )}
    </motion.li>
  )
}
