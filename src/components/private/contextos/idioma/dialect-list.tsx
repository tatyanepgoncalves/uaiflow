import { BadgeCheck } from 'lucide-react'
import type { ChangeEvent, CSSProperties } from 'react'
import type { AccentOption } from '@/types/languages'

interface DialectListProps {
  dialects: AccentOption[]
  name?: string
  onChange: (value: string) => void
  value: string
}

export default function DialectList({
  dialects,
  name = 'dialect',
  onChange,
  value,
}: DialectListProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value)
  }

  return (
    <div
      aria-label="Sotaque ou dialeto"
      className="gap-3 space-y-3 md:grid md:grid-cols-3"
      role="radiogroup"
    >
      {dialects.map((dialect, index) => (
        <label
          className="bg-card border-border has-checked:border-primary-500 has-checked:bg-primary-100 dark:border-outline-variant/40 dark:has-checked:border-secondary-400 dark:has-checked:bg-secondary-600/30 has-focus-visible:ring-ring/50 animate-fade-up flex h-30 cursor-pointer items-start gap-3 rounded-xl border p-4 shadow-sm transition-colors has-focus-visible:ring-2"
          key={dialect.value}
          style={{ '--delay': `${index * 60}ms` } as CSSProperties}
        >
          <input
            checked={value === dialect.value}
            className="peer sr-only"
            name={name}
            onChange={handleChange}
            type="radio"
            value={dialect.value}
          />

          {/* Indicador do radio */}
          <span className="bg-surface-container-high peer-checked:border-primary-700 dark:peer-checked:border-secondary-400 mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-transparent transition-colors peer-checked:[&>span]:scale-100">
            <span className="bg-primary-700 dark:bg-secondary-400 size-2.5 scale-0 rounded-full transition-transform" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="text-heading-primary block font-semibold">
              {dialect.label}
            </span>
            <span className="text-description-primary mt-0.5 block truncate text-sm">
              {dialect.description}
            </span>
          </span>

          <BadgeCheck className="text-primary-700 dark:text-secondary-400 size-5 shrink-0 opacity-0 transition-opacity peer-checked:opacity-100" />
        </label>
      ))}
    </div>
  )
}
