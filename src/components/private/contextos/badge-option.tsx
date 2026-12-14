'use client'

import type React from 'react'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'

interface BadgeOptionProps {
  background?: string
  border?: string
  className?: string
  color?: string
  disabled?: boolean
  Icon: React.ComponentType<{ className?: string }>
  isSelected: boolean
  onToggle: (topic: string) => void
  slug?: string
  text?: string
  topic: string
}

export default function BadgeOption({
  isSelected,
  disabled = false,
  Icon,
  color,
  onToggle,
  topic,
  className = '',
  text = '',
}: BadgeOptionProps) {
  const handleClick = useCallback(() => {
    onToggle(topic)
  }, [topic, onToggle])

  const visualSelected = isSelected
    ? 'border-purple-600/60 bg-purple-500/12 text-purple-950 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-violet-100'
    : 'border-border/80 bg-muted/40 text-foreground/85 hover:border-purple-500/35 hover:bg-purple-500/8 hover:text-foreground dark:border-zinc-800/90 dark:bg-zinc-900/55 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'

  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        'group focus-visible:ring-ring relative inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left transition-all duration-200 outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
        visualSelected,
        className
      )}
      disabled={disabled}
      onClick={handleClick}
      type="button"
    >
      <span
        className={cn(
          'truncate font-sans text-xs font-semibold tracking-wide sm:text-sm',
          text
        )}
      >
        {topic}
      </span>

      {isSelected ? (
        <Icon
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 text-purple-600 dark:text-violet-300',
            color
          )}
        />
      ) : null}
    </button>
  )
}
