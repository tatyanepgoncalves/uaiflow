'use client'

import type { LucideIcon } from 'lucide-react'
import { MonitorSmartphone, Moon, SunDim } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { Button } from '../../ui/button'
import LogoutButton from '../buttons/logout-button'

export const THEME_OPTIONS = [
  { value: 'light', label: 'Claro', icon: SunDim },
  { value: 'dark', label: 'Escuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: MonitorSmartphone },
] as const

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
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={`Tema atual: ${currentThemeLabel}. Clique para alternar`}
            nativeButton={false}
            variant="ghost"
          />
        }
      >
        <Icon className="size-4 shrink-0" />
        <span>{currentThemeLabel}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-full space-y-4 sm:w-40 sm:max-w-80">
        <Accordion className="space-y-3">
          <AccordionItem className="space-y-3">
            <AccordionTrigger
              render={
                <Button
                  aria-label={`Tema atual: ${currentThemeLabel}. Clique para alternar`}
                  className="bg-transparent"
                  nativeButton={false}
                  variant="outline"
                />
              }
            >
              <Icon className="size-4 shrink-0" />
              <span>{currentThemeLabel}</span>
            </AccordionTrigger>

            <AccordionContent>
              <div
                aria-label="Selecionar tema da interface"
                className="grid grid-cols-1 gap-1 rounded-xl"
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
                      nativeButton={false}
                      onClick={() => setTheme(value)}
                      role="radio"
                      type="button"
                      variant="ghost"
                    >
                      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                      <span>{label}</span>
                    </Button>
                  )
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Separator />

        <LogoutButton className="textxs w-full border-0 bg-transparent" />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
