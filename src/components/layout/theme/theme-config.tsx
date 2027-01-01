'use client'

import { MonitorSmartphone, Moon, SunDim } from 'lucide-react'
import { useTheme } from 'next-themes'
import type { MouseEvent } from 'react'
import { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const THEME_OPTIONS = [
  { value: 'light', label: 'Claro', icon: SunDim },
  { value: 'dark', label: 'Escuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: MonitorSmartphone },
] as const

export function ThemeConfig() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleThemeClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      setTheme(event.currentTarget.value)
    },
    [setTheme]
  )

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-full animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70"
      />
    )
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
          Aparência
        </span>
      </div>

      <div
        aria-label="Selecionar tema da interface"
        className="grid grid-cols-3 gap-1 rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/90"
        role="radiogroup"
      >
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
          const isSelected = theme === value

          return (
            <Button
              aria-checked={isSelected}
              className={cn(
                'flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150',
                isSelected
                  ? 'bg-linear-to-r from-purple-600 to-violet-600 text-white shadow-xs shadow-violet-600/25 hover:text-white'
                  : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100'
              )}
              key={value}
              nativeButton={true}
              onClick={handleThemeClick}
              role="radio"
              type="button"
              value={value}
              variant="ghost"
            >
              <Icon aria-hidden="true" className="size-3.5 shrink-0" />
              <span>{label}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
