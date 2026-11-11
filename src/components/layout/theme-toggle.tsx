'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evita erros de hidratação renderizando apenas após montar no cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  const setLightTheme = useCallback(() => setTheme('light'), [setTheme])
  const setDarkTheme = useCallback(() => setTheme('dark'), [setTheme])
  const setSystemTheme = useCallback(() => setTheme('system'), [setTheme])

  if (!mounted) {
    return <div className="h-9 w-9" /> // Placeholder neutro
  }

  // Mapeia o nome dinâmico para o texto do lado direito
  let currentThemeLabel = 'Sistema'

  if (theme === 'light') {
    currentThemeLabel = 'Claro'
  } else if (theme === 'dark') {
    currentThemeLabel = 'Escuro'
  }

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500 uppercase">Aparência</span>
        <span className="font-medium text-[#B892FF] text-xs capitalize">
          {currentThemeLabel}
        </span>
      </div>
      <div className="flex h-10 items-center justify-between rounded-md border dark:border-border/12">
        <button
          className={cn(
            'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
            theme === 'light'
              ? 'bg-primary font-medium text-white'
              : 'text-zinc-400'
          )}
          onClick={setLightTheme}
          title="Modo Claro"
          type="button"
        >
          <Sun className="h-4 w-4 shrink-0" />
          <p className="text-[11px] leading-3.5 tracking-[0.44px]">Claro</p>
        </button>

        <button
          className={cn(
            'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
            theme === 'dark'
              ? 'bg-primary font-medium text-white'
              : 'text-zinc-400'
          )}
          onClick={setDarkTheme}
          title="Modo Escuro"
          type="button"
        >
          <Moon className="h-4 w-4 shrink-0" />
          <p
            className={cn(
              'text-[11px] leading-3.5 tracking-[0.44px]',
              theme === 'dark' && 'text-white'
            )}
          >
            Escuro
          </p>
        </button>

        <button
          className={cn(
            'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
            theme === 'system'
              ? 'bg-primary font-medium text-white'
              : 'text-zinc-400'
          )}
          onClick={setSystemTheme}
          title="Seguir o Sistema"
          type="button"
        >
          <Monitor className="h-4 w-4 shrink-0" />
          <p className="text-[11px] leading-3.5 tracking-[0.44px]">Sistema</p>
        </button>
      </div>
    </div>
  )
}
