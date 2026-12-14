import { Flame, Minus, Plus } from 'lucide-react'
import type { ChangeEvent, FocusEvent, MouseEvent } from 'react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'
import type { ActivationMode } from './clamp-goal'
import {
  ACTIVATION_MODES,
  clampGoal,
  GOAL_PRESETS,
  MAX_GOAL,
  MIN_GOAL,
} from './clamp-goal'

interface RitmoSectionProps {
  flow: UserContextFlow
}

export default function RitmoSection({ flow }: RitmoSectionProps) {
  const {
    dailyGoalChunks,
    handleDecreaseGoal,
    handleIncreaseGoal,
    handleSelectPresetGoal,
    setDailyGoalChunks,
  } = flow.chunksFlow
  const { activationMode, setActivationMode } = flow

  const [goalInput, setGoalInput] = useState(String(dailyGoalChunks))

  useEffect(() => {
    setGoalInput(String(dailyGoalChunks))
  }, [dailyGoalChunks])

  function handleGoalChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.currentTarget.value
    setGoalInput(raw)

    const parsed = Number(raw)
    if (raw !== '' && parsed >= MIN_GOAL && parsed <= MAX_GOAL) {
      setDailyGoalChunks(Math.round(parsed))
    }
  }

  function handleGoalBlur(event: FocusEvent<HTMLInputElement>) {
    const parsed = Number(event.currentTarget.value)
    const next = Number.isNaN(parsed) ? dailyGoalChunks : clampGoal(parsed)
    setDailyGoalChunks(next)
    setGoalInput(String(next))
  }

  function handlePreset(event: MouseEvent<HTMLButtonElement>) {
    handleSelectPresetGoal(Number(event.currentTarget.value))
  }

  function handleModeChange(event: ChangeEvent<HTMLInputElement>) {
    setActivationMode(event.currentTarget.value as ActivationMode)
  }

  return (
    <section className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-12 xl:gap-8">
      <div className="border-border/80 bg-muted/25 flex flex-col justify-between gap-5 rounded-2xl border p-4 sm:p-5 xl:col-span-6 dark:border-zinc-800/80 dark:bg-zinc-900/35">
        <div className="space-y-1">
          <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
            Meta diária de Chunks
          </h3>
          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            Defina quantos blocos lexicais você pretende praticar por dia.
          </p>
        </div>

        <div className="border-border/80 bg-card mx-auto flex w-full max-w-xs items-center justify-between gap-2 rounded-2xl border p-2 shadow-2xs dark:border-zinc-800/90">
          <button
            aria-label="Diminuir meta diária"
            className="border-border/80 bg-muted/50 text-card-foreground focus-visible:ring-ring flex size-10 cursor-pointer items-center justify-center rounded-xl border transition-all outline-none hover:border-purple-500/35 hover:bg-purple-500/10 focus-visible:ring-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/15"
            disabled={dailyGoalChunks <= MIN_GOAL}
            onClick={handleDecreaseGoal}
            type="button"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5">
            <Flame
              aria-hidden="true"
              className="size-5 shrink-0 fill-amber-500/20 text-amber-500"
            />
            <input
              aria-label="Meta diária de chunks"
              className="text-card-foreground w-14 [appearance:textfield] bg-transparent text-center text-xl font-black tabular-nums focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              inputMode="numeric"
              max={MAX_GOAL}
              min={MIN_GOAL}
              onBlur={handleGoalBlur}
              onChange={handleGoalChange}
              type="number"
              value={goalInput}
            />
            <span className="text-muted-foreground text-xs font-medium">
              / dia
            </span>
          </div>

          <button
            aria-label="Aumentar meta diária"
            className="border-border/80 bg-muted/50 text-card-foreground focus-visible:ring-ring flex size-10 cursor-pointer items-center justify-center rounded-xl border transition-all outline-none hover:border-purple-500/35 hover:bg-purple-500/10 focus-visible:ring-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/15"
            disabled={dailyGoalChunks >= MAX_GOAL}
            onClick={handleIncreaseGoal}
            type="button"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="w-full space-y-2.5">
          <span className="text-muted-foreground text-xs font-semibold">
            Atalhos
          </span>
          <div className="flex flex-wrap gap-2">
            {GOAL_PRESETS.map((preset) => {
              const isSelected = dailyGoalChunks === preset

              return (
                <button
                  aria-pressed={isSelected}
                  className={cn(
                    'focus-visible:ring-ring cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-all outline-none focus-visible:ring-2',
                    isSelected
                      ? 'border-purple-600/60 bg-purple-500/15 text-purple-950 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/25 dark:text-violet-100'
                      : 'border-border/80 bg-card text-muted-foreground hover:text-foreground hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
                  )}
                  key={preset}
                  onClick={handlePreset}
                  type="button"
                  value={preset}
                >
                  {preset} chunks
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="border-border/80 bg-muted/25 flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:p-5 xl:col-span-6 dark:border-zinc-800/80 dark:bg-zinc-900/35">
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
          className="space-y-3"
          role="radiogroup"
        >
          {ACTIVATION_MODES.map((mode) => {
            const isChecked = activationMode === mode.value

            return (
              <label
                className={cn(
                  'focus-visible:ring-ring flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all has-focus-visible:ring-2 sm:p-4',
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
    </section>
  )
}
