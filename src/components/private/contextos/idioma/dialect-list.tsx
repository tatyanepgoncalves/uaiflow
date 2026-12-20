import { BadgeCheck } from 'lucide-react'
import type { ChangeEvent, CSSProperties } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { AccentOption } from '@/types/languages'

interface DialectListProps {
  dialects: AccentOption[]
  label?: string
  name?: string
  onChange: (value: string) => void
  value: string
}

export default function DialectList({
  dialects,
  label = 'Sotaque ou dialeto',
  name = 'dialect',
  onChange,
  value,
}: DialectListProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value)
  }

  return (
    <div aria-label={label} className="flex flex-wrap gap-3" role="radiogroup">
      {dialects.map((dialect, index) => {
        const isChecked = value === dialect.value

        return (
          <label className="cursor-pointer" key={dialect.value}>
            <Badge
              className={cn(
                'animate-fade-up has-focus-visible:ring-ring flex cursor-pointer text-xs',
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
                value={dialect.value}
              />

              {dialect.label}

              <BadgeCheck
                aria-hidden="true"
                className={cn(
                  'size-5 shrink-0 text-purple-600 transition-opacity dark:text-violet-300',
                  isChecked ? 'opacity-100' : 'opacity-0'
                )}
              />
            </Badge>
          </label>
        )
      })}
    </div>
  )
}
