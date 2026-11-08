'use client'

import { useCallback } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import type { Accent } from '@/types/types'

interface AccentOptionProps {
  accent: Accent
  disabled?: boolean
  Icon: React.ComponentType<{ className?: string }>
  isSelected: boolean
  onToggle: (accent: string) => void
}

export default function AccentOption({
  isSelected,
  disabled = false,
  Icon,
  accent,
  onToggle,
}: AccentOptionProps) {
  const handleClick = useCallback(() => {
    onToggle(accent.name)
  }, [accent.name, onToggle])

  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        'group flex w-full min-w-0 items-start justify-between gap-3 rounded-xl border p-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#551ee7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-[#8054ff] dark:focus-visible:ring-offset-zinc-950',
        isSelected
          ? 'border-[#551ee7] bg-[#F7F1FF] shadow-sm dark:border-[#6e44ff] dark:bg-[#1f173d]/90'
          : 'border-[#eae6fb] bg-[#FAF9FD] hover:border-[#cfc2f5] hover:bg-[#F7F1FF]/60 dark:border-[#b892ff]/15 dark:bg-[#1b1435] dark:hover:border-[#8054ff]/40 dark:hover:bg-[#221945]'
      )}
      disabled={disabled}
      onClick={handleClick}
      type="button"
    >
      <Accordion>
        <AccordionItem value={accent.id}>
          <AccordionTrigger className="py-1">
            <h2 className="truncate font-semibold text-sm text-zinc-800 dark:text-zinc-100">
              {accent.name}
            </h2>
          </AccordionTrigger>

          <AccordionContent>
            {accent.description ? (
              <p className="font-sans text-xs text-zinc-600 leading-relaxed dark:text-zinc-300">
                {accent.description}
              </p>
            ) : null}
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {isSelected ? (
        <Icon
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#551ee7] dark:text-[#8054ff]"
        />
      ) : null}
    </button>
  )
}
