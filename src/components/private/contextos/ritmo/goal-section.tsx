import { Flame, Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GOAL_PRESETS, MAX_GOAL, MIN_GOAL } from './clamp-goal'

interface GoalSectionProps {
  dailyGoalChunks: number
  goalInput: string
  handleDecreaseGoal: () => void
  handleGoalBlur: (event: React.FocusEvent<HTMLInputElement>) => void
  handleGoalChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  handleIncreaseGoal: () => void
  handlePreset: (event: React.MouseEvent<HTMLButtonElement>) => void
}

export default function GoalSection({
  handleDecreaseGoal,
  handleIncreaseGoal,
  goalInput,
  handleGoalChange,
  handleGoalBlur,
  handlePreset,
  dailyGoalChunks,
}: GoalSectionProps) {
  return (
    <div
      className="flex flex-col justify-between gap-5"
      // className="border-border/80 bg-muted/25 flex flex-col justify-between gap-5 rounded-2xl border p-4 sm:p-5 xl:col-span-6 dark:border-zinc-800/80 dark:bg-zinc-900/35"
    >
      <div className="space-y-1">
        <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
          Meta diária de Blocos de Frases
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
            aria-label="Meta diária de blocos de frases"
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
                {preset} blocos
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
