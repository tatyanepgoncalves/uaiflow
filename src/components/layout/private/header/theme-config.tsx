'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface ThemeConfigProps {
  button?: string
  className?: string
  text?: string
}

export default function ThemeConfig({
  className,
  button,
  text,
}: ThemeConfigProps) {
  const { theme, setTheme } = useTheme()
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

  return (
    <div
      className={cn(
        'flex w-full items-center justify-between gap-2',
        className
      )}
    >
      <button
        className={cn(
          'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
          theme === 'light'
            ? 'bg-primary shadow-primary/80 font-medium text-white shadow-md'
            : 'text-zinc-400',
          button
        )}
        onClick={setLightTheme}
        title="Modo Claro"
        type="button"
      >
        <Sun className="h-4 w-4 shrink-0" />
        <p className={cn(text)}>Claro</p>
      </button>
      <button
        className={cn(
          'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
          theme === 'dark'
            ? 'bg-primary shadow-primary/80 font-medium text-white shadow-md'
            : 'text-zinc-400',
          button
        )}
        onClick={setDarkTheme}
        title="Modo Escuro"
        type="button"
      >
        <Moon className="h-4 w-4 shrink-0" />
        <p className={cn(text)}>Escuro</p>
      </button>
      <button
        className={cn(
          'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
          theme === 'system'
            ? 'bg-primary shadow-primary/80 font-medium text-white shadow-md'
            : 'text-zinc-400',
          button
        )}
        onClick={setSystemTheme}
        title="Seguir o Sistema"
        type="button"
      >
        <Monitor className="h-4 w-4 shrink-0" />
        <p className={cn(text)}>Sistema</p>
      </button>
    </div>
  )
}
