import { BadgeCheck } from 'lucide-react'
import type { ChangeEvent, CSSProperties } from 'react'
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
      {dialects.map((dialect, index) => (
        <label
          className="bg-surface-container-low hover:bg-surface-container has-checked:bg-primary-100 dark:has-checked:bg-secondary-600/30 has-focus-visible:ring-ring animate-fade-up flex min-h-20 cursor-pointer items-start gap-3 rounded-xl p-4 transition-colors has-focus-visible:ring-2"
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

          <span className="min-w-0 flex-1 space-y-0.5">
            <span className="text-heading-primary block truncate text-sm font-semibold wrap-break-word">
              {dialect.label}
            </span>
            {dialect.description ? (
              <span className="text-description-primary line-clamp-2 block truncate text-sm">
                {dialect.description}
              </span>
            ) : null}
          </span>

          <BadgeCheck
            aria-hidden="true"
            className="text-primary-700 dark:text-secondary-300 size-5 shrink-0 opacity-0 transition-opacity peer-checked:opacity-100"
          />
        </label>
      ))}
    </div>
  )
}
