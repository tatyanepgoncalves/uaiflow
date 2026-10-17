'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export default function ThemeConfig() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evita erros de hidratação renderizando apenas após montar no cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-9 w-9" /> // Placeholder neutro
  }

  return (
    <div className="flex w-full items-center justify-between gap-2">
      <button
        className={cn(
          'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
          theme === 'light'
            ? 'bg-primary font-medium text-white'
            : 'text-zinc-400'
        )}
        onClick={() => setTheme('light')}
        title="Modo Claro"
        type="button"
      >
        <Sun className="h-4 w-4 shrink-0" />
        <p>Claro</p>
      </button>
      <button
        className={cn(
          'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
          theme === 'dark'
            ? 'bg-primary font-medium text-white'
            : 'text-zinc-400'
        )}
        onClick={() => setTheme('dark')}
        title="Modo Escuro"
        type="button"
      >
        <Moon className="h-4 w-4 shrink-0" />
        <p>Escuro</p>
      </button>
      <button
        className={cn(
          'flex h-10 w-full items-center justify-center gap-2 rounded-md p-2',
          theme === 'system'
            ? 'bg-primary font-medium text-white'
            : 'text-zinc-400'
        )}
        onClick={() => setTheme('system')}
        title="Seguir o Sistema"
        type="button"
      >
        <Monitor className="h-4 w-4 shrink-0" />
        <p>Sistema</p>
      </button>
    </div>
  )
}
