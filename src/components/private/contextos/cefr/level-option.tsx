import type { ChangeEvent } from 'react'
import { cn } from '@/lib/utils'
import type { CEFRLevel } from '@/types/uaiFlow'

interface LevelOption {
  desc: string
  level: string
  title: string
}

type Tone = 'primary' | 'success'

// Classes completas para o Tailwind detectar
const TONES: Record<Tone, { checked: string; panel: string }> = {
  primary: {
    checked:
      'has-checked:border-primary-500 has-checked:bg-primary-100 has-checked:text-primary-800 dark:has-checked:border-secondary-400 dark:has-checked:bg-secondary-600/30 dark:has-checked:text-secondary-100',
    panel:
      'border-primary-300 bg-primary-100/60 dark:border-secondary-400/40 dark:bg-secondary-600/20',
  },
  success: {
    checked:
      'has-checked:border-success has-checked:bg-success/10 has-checked:text-success-foreground dark:has-checked:text-success',
    panel: 'border-success/40 bg-success/10',
  },
}

interface LevelPickerProps {
  description: string
  id: string
  levels: LevelOption[]
  onChange: (level: CEFRLevel) => void
  title: string
  tone: Tone
  value: string
}

export default function LevelPicker({
  description,
  id,
  levels,
  onChange,
  title,
  tone,
  value,
}: LevelPickerProps) {
  const styles = TONES[tone]
  const selected = levels.find((item) => item.level === value)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value as CEFRLevel)
  }

  return (
    <div className="border-border dark:border-outline-variant/40 space-y-4 rounded-xl border p-4 md:p-5">
      <div className="space-y-1">
        <h3 className="text-heading-primary font-semibold" id={`${id}-title`}>
          {title}
        </h3>
        <p className="text-description-primary text-sm">{description}</p>
      </div>

      <div
        aria-labelledby={`${id}-title`}
        className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-3 xl:grid-cols-6"
        role="radiogroup"
      >
        {levels.map((item) => (
          <label
            className={cn(
              'bg-card border-border text-heading-primary hover:bg-surface-container-low dark:border-outline-variant/40 has-focus-visible:ring-ring/50 flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-bold transition-colors has-focus-visible:ring-2',
              styles.checked
            )}
            key={item.level}
          >
            <input
              checked={value === item.level}
              className="sr-only"
              name={id}
              onChange={handleChange}
              type="radio"
              value={item.level}
            />
            {item.level}
          </label>
        ))}
      </div>

      {/* Descrição do nível selecionado */}
      <div
        aria-live="polite"
        className={cn('min-h-20 rounded-lg border p-3', styles.panel)}
      >
        {selected ? (
          <>
            <p className="text-heading-primary text-sm font-semibold">
              {selected.title}
            </p>
            <p className="text-description-primary mt-0.5 text-sm">
              {selected.desc}
            </p>
          </>
        ) : (
          <p className="text-description-primary text-sm">
            Selecione um nível para ver a descrição.
          </p>
        )}
      </div>
    </div>
  )
}
