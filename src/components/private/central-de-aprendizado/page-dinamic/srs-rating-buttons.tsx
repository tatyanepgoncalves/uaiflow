'use client'

import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SrsRating, SrsProgressSnapshot, calculateRatingPreviews } from '@/helpers/src-preview'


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
  const previews = useMemo(
    () => calculateRatingPreviews(progress),
    [progress]
  )

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 sm:grid-cols-4',
        className
      )}
    >
      {RATING_BUTTON_CONFIG.map(({ rating, label }) => {
        const preview = previews[rating]
        const isSelected = selectedRating === rating

        return (
          <div className="flex flex-col items-center gap-1.5" key={rating}>
            <span className="text-xs font-medium text-zinc-400 tabular-nums">
              {preview.label}
            </span>
            <Button
              className={cn(
                'w-full rounded-full border border-zinc-700/80 bg-zinc-800/90 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-purple-500/60 hover:bg-zinc-700/90',
                isSelected &&
                  'border-purple-500 bg-purple-600 text-white hover:bg-purple-600'
              )}
              disabled={disabled}
              onClick={() => onRate(rating)}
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