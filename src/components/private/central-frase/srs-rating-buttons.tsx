'use client'

import type { MouseEvent } from 'react'
import { useCallback, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import type { SrsProgressSnapshot, SrsRating } from '@/helpers/src-preview'
import { calculateRatingPreviews } from '@/helpers/src-preview'
import { cn } from '@/lib/utils'

interface SrsRatingButtonsProps {
  className?: string
  disabled?: boolean
  onRate: (rating: SrsRating) => void
  progress?: SrsProgressSnapshot | null
  selectedRating?: SrsRating | null
}

const RATING_BUTTON_CONFIG: ReadonlyArray<{
  label: string
  rating: SrsRating
}> = [
  { label: 'De novo', rating: 'AGAIN' },
  { label: 'Difícil', rating: 'HARD' },
  { label: 'Bom', rating: 'GOOD' },
  { label: 'Fácil', rating: 'EASY' },
]

export function SrsRatingButtons({
  className,
  disabled = false,
  onRate,
  progress,
  selectedRating = null,
}: SrsRatingButtonsProps) {
  const previews = useMemo(() => calculateRatingPreviews(progress), [progress])

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const rating = event.currentTarget.dataset.rating as SrsRating
      onRate(rating)
    },
    [onRate]
  )

  const RATING_STYLES: Record<SrsRating, string> = {
    AGAIN:
      'border-rose-500 text-rose-500 hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-700 dark:hover:text-rose-200',
    HARD: ' border-amber-500 text-amber-500 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-200',
    GOOD: 'border-emerald-500 text-emerald-500 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-200',
    EASY: 'border-violet-400 text-violet-400 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-violet-700 dark:hover:text-violet-100',
  }

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3',
        className
      )}
    >
      {RATING_BUTTON_CONFIG.map(({ rating, label }) => {
        const preview = previews[rating]
        const isSelected = selectedRating === rating

        return (
          <div className="flex flex-col items-center gap-1.5" key={rating}>
            <span className="text-muted-foreground text-[11px] font-semibold tabular-nums">
              {preview.label}
            </span>
            <Button
              aria-pressed={isSelected}
              className={cn(
                'h-11 w-full rounded-xl px-4 text-xs font-semibold transition-all sm:text-sm',
                RATING_STYLES[rating],
                isSelected && RATING_STYLES[rating]
              )}
              data-rating={rating}
              disabled={disabled}
              nativeButton={false}
              onClick={handleClick}
              type="button"
              variant="outline"
            >
              {label}
            </Button>
          </div>
        )
      })}
    </div>
  )
}
