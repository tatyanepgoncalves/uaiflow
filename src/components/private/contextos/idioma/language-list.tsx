'use client'

import { BadgeCheck } from 'lucide-react'
import type { ChangeEvent, CSSProperties } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { LanguageItem } from '@/services/languages-service'

interface LanguageListProps {
  code?: string
  label?: string
  languages: LanguageItem[]
  name?: string
  onChange: (value: string) => void
  value: string
}

export default function LanguageList({
  languages,
  label = 'Idiomas',
  name = 'idiomas',
  onChange,
  value,
}: LanguageListProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }

  return (
    <div aria-label={label} className="flex flex-wrap gap-3" role="radiogroup">
      {languages.map((language, index) => {
        const isChecked = value === language.code

        return (
          <label className="cursor-pointer" key={language.id}>
            <Badge
              className={cn(
                'animate-fade-up has-focus-visible:ring-ring flex cursor-pointer gap-1 text-xs',
                isChecked
                  ? 'text-foreground border-purple-600/60 bg-purple-500/12 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-zinc-200'
                  : 'border-border/80 bg-muted/40 text-muted-foreground hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:bg-zinc-900/55 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
              )}
              style={{ '--delay': `${index * 60}ms` } as CSSProperties}
            >
              <input
                checked={isChecked}
                className="peer sr-only"
                name={name}
                onChange={handleChange}
                type="radio"
                value={language.code}
              />

              <h3 className="font-mono text-xs font-bold tracking-tight text-purple-700 dark:text-violet-300">
                {language.code}
              </h3>
              {language.name}

              <BadgeCheck
                aria-hidden="true"
                className={cn(
                  'size-5 shrink-0 text-purple-600 transition-opacity dark:text-violet-300',
                  isChecked ? 'opacity-100' : 'hidden opacity-0'
                )}
              />
            </Badge>
          </label>
        )
      })}
    </div>
  )
}
