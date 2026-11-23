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

  return (
    <button
      className={cn(
        'group relative flex w-fit items-center gap-3 rounded-xl border px-3 py-1 transition-all duration-200',
        isSelected
          ? 'border-[#551ee7] bg-[#F7F1FF] shadow-md shadow-[#551ee7]/5 dark:border-[#6e44ff] dark:bg-[#1f173d]/90'
          : 'border-[#eae6fb] bg-[#FAF9FD] hover:border-zinc-300 hover:bg-zinc-100/60 dark:border-[#b892ff]/15 dark:bg-[#1b1435] dark:hover:bg-[#221945]',
        className
      )}
      disabled={disabled}
      onClick={handleClick}
      type="button"
    >
      <span
        className={cn(
          'w-full truncate font-sans text-sm tracking-wider text-zinc-800 dark:text-zinc-100',
          text
        )}
      >
        {topic}
      </span>
      {isSelected ? (
        <Icon
          className={cn(
            'h-4 w-4 shrink-0 text-[#551ee7] dark:text-[#8054ff]',
            color
          )}
        />
      ) : null}
    </button>
  )
}
