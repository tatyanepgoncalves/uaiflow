import { BadgeCheck } from 'lucide-react'
import type { ChangeEvent, CSSProperties } from 'react'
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
    <div
      aria-label={label}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
      role="radiogroup"
    >
      {dialects.map((dialect, index) => {
        const isChecked = value === dialect.value

        return (
          <label
            className={cn(
              'animate-fade-up has-focus-visible:ring-ring flex min-h-22 cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 transition-all has-focus-visible:ring-2',
              isChecked
                ? 'border-purple-600/60 bg-purple-500/12 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/20'
                : 'border-border/80 bg-muted/40 hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:bg-zinc-900/55 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
            )}
            key={dialect.value}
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

            <span className="min-w-0 flex-1 space-y-1">
              <span className="text-card-foreground block truncate text-sm font-bold">
                {dialect.label}
              </span>
              {dialect.description ? (
                <span className="text-muted-foreground line-clamp-2 block text-xs leading-relaxed">
                  {dialect.description}
                </span>
              ) : null}
            </span>

            <BadgeCheck
              aria-hidden="true"
              className={cn(
                'size-5 shrink-0 text-purple-600 transition-opacity dark:text-violet-300',
                isChecked ? 'opacity-100' : 'opacity-0'
              )}
            />
          </label>
        )
      })}
    </div>
  )
}
