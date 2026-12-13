'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { useCallback } from 'react'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import { CEFR_TONE } from '@/lib/cefr-tone'
import { cn } from '@/lib/utils'
import type { CEFRLevel } from '@/types/uaiFlow'
import { CHUNK_PATH } from '@/utils/central-de-aprendizagem'

interface ChunkPillProps {
  chunk: ChunkPracticeItem
  index: number
  isCompleted: boolean
  isSelected: boolean
  onSelect: (chunk: ChunkPracticeItem) => void
  reduceMotion: boolean
}

const DEFAULT_CEFR_BADGE_TONE =
  'border border-purple-500/35 bg-purple-600/15 text-purple-900 dark:border-violet-400/35 dark:bg-violet-500/25 dark:text-violet-100'

export default function ChunkPill({
  chunk,
  index,
  isCompleted,
  isSelected,
  onSelect,
  reduceMotion,
}: ChunkPillProps) {
  const handleClick = useCallback(() => onSelect(chunk), [chunk, onSelect])

  const level: CEFRLevel = chunk.cefrLevel
  const customTone = CEFR_TONE[level]

  const pillClass =
    'inline-flex max-w-full items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-sm font-semibold transition-all sm:py-2.5 sm:pr-5 sm:pl-2.5 sm:text-base'

  const levelBadge = (
    <span
      aria-hidden="true"
      className={cn(
        'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide uppercase shadow-2xs',
        DEFAULT_CEFR_BADGE_TONE,
        customTone
      )}
    >
      {level}
    </span>
  )

  return (
    <motion.li
      animate={{ opacity: 1, y: 0 }}
      className="min-w-0"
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
            'border-border/80 bg-muted/60 text-muted-foreground cursor-not-allowed border line-through opacity-75'
          )}
        >
          <Check aria-hidden="true" className="ml-1 size-4 shrink-0" />
          <span className="truncate">{chunk.expression}</span>
          <span className="sr-only">(já praticado)</span>
        </span>
      ) : (
        <Link
          aria-current={isSelected ? 'true' : undefined}
          className={cn(
            pillClass,
            'focus-visible:ring-ring border outline-none focus-visible:ring-2',
            isSelected
              ? 'border-purple-600 bg-linear-to-r from-purple-600 to-violet-600 text-white shadow-md shadow-purple-600/25'
              : 'border-purple-500/30 bg-purple-500/10 text-purple-950 shadow-2xs hover:-translate-y-0.5 hover:border-purple-600/50 hover:bg-purple-500/18 dark:border-violet-400/25 dark:bg-violet-950/55 dark:text-violet-100 dark:hover:border-violet-400/45 dark:hover:bg-violet-900/65'
          )}
          href={`${CHUNK_PATH}/${encodeURIComponent(chunk.slug)}`}
          onClick={handleClick}
        >
          {levelBadge}
          <span className="truncate">{chunk.expression}</span>
          <span className="sr-only">(nível {level})</span>
        </Link>
      )}
    </motion.li>
  )
}
