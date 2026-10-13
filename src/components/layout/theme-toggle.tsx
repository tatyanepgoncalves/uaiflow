// theme-toggle.tsx
'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evita erros de hidratação renderizando apenas após montar no cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-9 w-9" /> // Placeholder neutro
  }

  // Mapeia o nome dinâmico para o texto do lado direito
  const currentThemeLabel = 
    theme === 'light' ? 'Claro' : 
    theme === 'dark' ? 'Escuro' : 'Sistema'

  return (
    <div className="w-full max-w-61.5 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500 uppercase">Aparência</span>
        <span className="text-[#B892FF] text-xs font-medium capitalize">
          {currentThemeLabel}
        </span>
      </div>
      <div className="flex items-center gap-1 rounded-xl border bg-[#F1EBFF] p-1 dark:border-white/5 dark:bg-[#0e091f]/80">

        <Button
          className={cn(theme === 'light' && 'border-[#7A52FF]/30 bg-white text-[#7A52FF] shadow-md')}
          variant='theme'
          onClick={() => setTheme('light')}
          title="Modo Claro"
          type="button"
        >
          <Sun className="h-4 w-4 shrink-0" />
          <p className="text-[11px] leading-3.5 tracking-[0.44px]">Claro</p>
        </Button>

        <Button
          className={cn(
            theme === 'dark'
              && 'border border-[#7A52FF]/40 bg-[#7A52FF]/25 text-[#B892FF]'
          )}
          onClick={() => setTheme('dark')}
          title="Modo Escuro"
          type="button"
          variant='theme'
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
        </Button>

        <Button
          className={cn(
            theme === 'system' && 'border border-[#7A52FF]/30 bg-white text-[#7A52FF] shadow-md hover:bg-white dark:border-[#7A52FF]/40 dark:bg-[#7A52FF]/25 dark:text-[#B892FF]'
          )}
          onClick={() => setTheme('system')}
          title="Seguir o Sistema"
          type="button"
          variant="theme"
        >
          <Monitor className="h-4 w-4 shrink-0" />
          <p className="text-[11px] leading-3.5 tracking-[0.44px]">Sistema</p>
        </Button>
      </div>
    </div>
  )
}