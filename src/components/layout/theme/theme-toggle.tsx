'use client'

import type { LucideIcon } from 'lucide-react'
import { MonitorSmartphone, Moon, SunDim } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useState } from 'react'
import { Button } from '../../ui/button'

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evita erros de hidratação renderizando apenas após montar no cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = useCallback(() => {
    let nextTheme = 'light'

    if (theme === 'light') {
      nextTheme = 'dark'
    } else if (theme === 'dark') {
      nextTheme = 'system'
    }

    setTheme(nextTheme)
  }, [theme, setTheme])

  if (!mounted) {
    return <div className="h-9 w-9" /> // Placeholder neutro
  }

  // Mapeia o nome dinâmico para o texto do lado direito
  let currentThemeLabel = 'Sistema'
  let Icon: LucideIcon = MonitorSmartphone

  if (theme === 'light') {
    currentThemeLabel = 'Claro'
    Icon = SunDim
  } else if (theme === 'dark') {
    currentThemeLabel = 'Escuro'
    Icon = Moon
  }

  return (
    <Button
      aria-label={`Tema atual: ${currentThemeLabel}. Clique para alternar`}
      onClick={toggleTheme}
      variant="ghost"
    >
      <Icon className="size-4 shrink-0" />
      <span>{currentThemeLabel}</span>
    </Button>
  )
}
