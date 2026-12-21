import { Check, Flag, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getLabelTone } from '@/utils/get-label-tone'
import { getLevelPresentation } from '@/utils/get-level-presentation'
import type { CefrLevel } from '@/utils/summary'
import { CEFR_ORDER, getSummary } from '@/utils/summary'

interface CefrProgressProps {
  currentLevel: string
  goalLevel: string
}

export default function CefrProgress({
  currentLevel,
  goalLevel,
}: CefrProgressProps) {
  const currentIndex = CEFR_ORDER.indexOf(currentLevel as CefrLevel)
  const goalIndex = CEFR_ORDER.indexOf(goalLevel as CefrLevel)
  const summary = getSummary(currentIndex, goalIndex)

  const hasValidRange =
    currentIndex >= 0 && goalIndex >= 0 && goalIndex > currentIndex

  const progressPercentage =
    currentIndex >= 0
      ? Math.round((currentIndex / (CEFR_ORDER.length - 1)) * 100)
      : 0

  return (
    <section
      aria-labelledby="cefr-title"
      className="border-border/90 bg-card relative overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-6 dark:border-zinc-800/90"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2
            className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg"
            id="cefr-title"
          >
            O seu progresso de nível
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm">{summary}</p>
        </div>

        {currentIndex >= 0 && goalIndex >= 0 && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-bold text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <Sparkles aria-hidden="true" className="size-3.5" />
            {CEFR_ORDER[currentIndex]} → {CEFR_ORDER[goalIndex]}
          </span>
        )}
      </div>

      {/* Linha conectora em desktop */}
      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="bg-muted absolute top-6 right-6 left-6 hidden h-1 rounded-full sm:block"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-purple-600 to-violet-500 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-2">
          {CEFR_ORDER.map((level, index) => {
            const isCurrent = index === currentIndex
            const isGoal = index === goalIndex
            const isPassed = currentIndex >= 0 && index < currentIndex
            const isOnPathToGoal =
              hasValidRange && index > currentIndex && index < goalIndex

            const presentation = getLevelPresentation(
              isCurrent,
              isGoal,
              isPassed,
              isOnPathToGoal
            )

            return (
              <li className="flex flex-col items-center gap-2" key={level}>
                <div
                  className={cn(
                    'relative flex size-12 items-center justify-center rounded-2xl text-sm font-extrabold transition-all duration-200',
                    presentation.nodeTone
                  )}
                >
                  {isPassed ? (
                    <Check
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-purple-600 p-0.5 text-white shadow-2xs"
                    />
                  ) : null}
                  {isGoal && !isCurrent ? (
                    <Flag
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-violet-600 p-0.5 text-white shadow-2xs"
                    />
                  ) : null}
                  <span>{level}</span>
                </div>

                <span
                  className={cn(
                    'min-h-4 text-center text-[11px] leading-tight font-semibold',
                    getLabelTone(isCurrent, isGoal)
                  )}
                >
                  {presentation.badgeLabel}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
