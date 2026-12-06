'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import type { MouseEvent } from 'react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const OPTIONS = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: Monitor },
] as const

interface ThemeConfigProps {
  className?: string
  /** Só ícones, para áreas estreitas como o header de detalhe. */
  compact?: boolean
}

export default function ThemeConfig({
  className,
  compact = false,
}: ThemeConfigProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evita erro de hidratação: o tema só é conhecido no cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  function handleSelect(event: MouseEvent<HTMLButtonElement>) {
    setTheme(event.currentTarget.value)
  }

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'bg-surface-container h-10 rounded-xl',
          compact ? 'w-28' : 'w-full',
          className
        )}
      />
    )
  }

  return (
    <div
      aria-label="Tema"
      className={cn(
        'bg-surface-container flex items-center gap-1 rounded-xl p-1',
        compact ? 'w-fit' : 'w-full',
        className
      )}
      role="group"
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          aria-pressed={theme === value}
          className={cn(
            'focus-visible:ring-ring flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors outline-none focus-visible:ring-2',
            compact ? 'size-8' : 'h-9 flex-1 px-3',
            theme === value
              ? 'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100'
              : 'text-description-primary hover:text-heading-primary'
          )}
          key={value}
          onClick={handleSelect}
          title={label}
          type="button"
          value={value}
        >
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          <span className={compact ? 'sr-only' : undefined}>{label}</span>
        </button>
      ))}
    </div>
  )
}
