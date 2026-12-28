import { cn } from '@/lib/utils'
import { ACTIVATION_MODES } from './clamp-goal'

interface DailySectionProps {
  activationMode: string
  handleModeChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export default function DailySection({
  handleModeChange,
  activationMode,
}: DailySectionProps) {
  return (
    <div className="flex flex-col justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
            Ritmo Sináptico & Daily Flow
          </h3>
          <span className="shrink-0 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-xs font-bold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
            Calibração
          </span>
        </div>
        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
          Defina como estes novos chunks influenciam o algoritmo de repetição
          espaçada SM-2.
        </p>
      </div>

      <div
        aria-label="Modo de ativação"
        className="flex flex-col items-center justify-between gap-2 md:flex-row"
        role="radiogroup"
      >
        {ACTIVATION_MODES.map((mode) => {
          const isChecked = activationMode === mode.value

          return (
            <label
              className={cn(
                'focus-visible:ring-ring flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all has-focus-visible:ring-2 sm:p-4',
                isChecked
                  ? 'border-purple-600/60 bg-purple-500/12 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/20'
                  : 'border-border/80 bg-card hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
              )}
              key={mode.value}
            >
              <input
                checked={isChecked}
                className="peer sr-only"
                name="activation-mode"
                onChange={handleModeChange}
                type="radio"
                value={mode.value}
              />

              <span
                className={cn(
                  'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                  isChecked
                    ? 'border-purple-600 dark:border-violet-400'
                    : 'border-muted-foreground/40 bg-muted/50'
                )}
              >
                <span
                  className={cn(
                    'size-2.5 rounded-full bg-purple-600 transition-transform dark:bg-violet-400',
                    isChecked ? 'scale-100' : 'scale-0'
                  )}
                />
              </span>

              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-card-foreground text-xs font-bold sm:text-sm">
                    {mode.title}
                  </span>
                  {mode.badge ? (
                    <span className="rounded-full border border-purple-500/25 bg-purple-500/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-purple-900 uppercase dark:border-violet-400/30 dark:bg-violet-500/25 dark:text-violet-100">
                      {mode.badge}
                    </span>
                  ) : null}
                </span>
                <span className="text-muted-foreground block text-xs leading-relaxed sm:text-sm">
                  {mode.description}
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
