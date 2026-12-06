'use client'

import type { LucideIcon } from 'lucide-react'
import { MonitorSmartphone, Moon, SunDim } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ThemeConfig() {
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
  let Icon: LucideIcon = MonitorSmartphone

  if (theme === 'light') {
    currentThemeLabel = 'Claro'
    Icon = SunDim
  } else if (theme === 'dark') {
    currentThemeLabel = 'Escuro'
    Icon = Moon
  }

  return (
    <Accordion defaultValue={['system']}>
      <AccordionItem>
        <AccordionTrigger className="flex items-center gap-2 text-neutral-700 dark:text-neutral-200">
          <Icon className="size-4 shrink-0" />
          <p>{currentThemeLabel}</p>
        </AccordionTrigger>
        <AccordionContent className="space-y-3">
          <Button
            className={cn(
              'w-full items-center justify-normal gap-2 font-normal text-neutral-600 dark:text-neutral-200',
              theme === 'light' && 'bg-primary text-white'
            )}
            onClick={setLightTheme}
            variant="ghost"
          >
            <SunDim className="size-4 shrink-0" />
            <p className="text-sm">Claro</p>
          </Button>

          <Button
            className={cn(
              'w-full items-center justify-normal gap-2 font-normal text-neutral-600 dark:text-neutral-200',
              theme === 'dark' && 'bg-primary text-white'
            )}
            onClick={setDarkTheme}
            variant="ghost"
          >
            <Moon className="size-4 shrink-0" />
            <p className="text-sm">Escuro</p>
          </Button>

          <Button
            className={cn(
              'w-full items-center justify-normal gap-2 font-normal text-neutral-600 dark:text-neutral-200',
              theme === 'system' && 'bg-primary text-white'
            )}
            onClick={setSystemTheme}
            variant="ghost"
          >
            <MonitorSmartphone className="size-4 shrink-0" />
            <p className="text-sm">Sistema</p>
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
