import type { ChangeEvent } from 'react'
import { cn } from '@/lib/utils'
import type { CEFRLevel } from '@/types/uaiFlow'

interface LevelOption {
  desc: string
  level: string
  title: string
}

type Tone = 'primary' | 'success'

const TONES: Record<
  Tone,
  { checked: string; indicator: string; panel: string }
> = {
  primary: {
    checked:
      'has-checked:border-purple-600/60 has-checked:bg-purple-500/15 has-checked:text-purple-950 dark:has-checked:border-violet-400/50 dark:has-checked:bg-violet-500/25 dark:has-checked:text-violet-100',
    indicator: 'bg-purple-600 dark:bg-violet-400',
    panel:
      'border-purple-500/25 bg-purple-500/8 dark:border-violet-400/25 dark:bg-violet-500/12',
  },
  success: {
    checked:
      'has-checked:border-emerald-600/60 has-checked:bg-emerald-500/15 has-checked:text-emerald-950 dark:has-checked:border-emerald-400/50 dark:has-checked:bg-emerald-500/20 dark:has-checked:text-emerald-100',
    indicator: 'bg-emerald-600 dark:bg-emerald-400',
    panel:
      'border-emerald-500/25 bg-emerald-500/8 dark:border-emerald-400/25 dark:bg-emerald-500/12',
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
    <div className="border-border/80 bg-muted/25 flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 dark:border-zinc-800/80 dark:bg-zinc-900/35">
      <div className="space-y-1">
        <h3
          className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg"
          id={`${id}-title`}
        >
          {title}
        </h3>
        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
          {description}
        </p>
      </div>

      <div
        aria-labelledby={`${id}-title`}
        className="grid grid-cols-3 gap-2 sm:grid-cols-6"
        role="radiogroup"
      >
        {levels.map((item) => {
          const isChecked = value === item.level

          return (
            <label
              className={cn(
                'border-border/80 bg-card text-card-foreground has-focus-visible:ring-ring relative flex h-11 cursor-pointer items-center justify-center rounded-xl border text-xs font-extrabold tracking-wide transition-all outline-none hover:border-purple-500/35 hover:bg-purple-500/8 has-focus-visible:ring-2 sm:text-sm dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12',
                styles.checked
              )}
              key={item.level}
            >
              <input
                checked={isChecked}
                className="sr-only"
                name={id}
                onChange={handleChange}
                type="radio"
                value={item.level}
              />
              <span>{item.level}</span>
              {isChecked ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bottom-1.5 h-1 w-4 rounded-full',
                    styles.indicator
                  )}
                />
              ) : null}
            </label>
          )
        })}
      </div>

      <div
        aria-live="polite"
        className={cn(
          'flex min-h-22 flex-col justify-center rounded-2xl border p-3.5 sm:p-4',
          styles.panel
        )}
      >
        {selected ? (
          <>
            <p className="text-card-foreground text-xs font-bold sm:text-sm">
              {selected.title}
            </p>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed sm:text-sm">
              {selected.desc}
            </p>
          </>
        ) : (
          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Selecione um nível para ver a descrição.
          </p>
        )}
      </div>
    </div>
  )
}
