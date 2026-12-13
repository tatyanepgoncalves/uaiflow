import { ArrowRight, FlaskConical, Target } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/user-context'

interface ContextDetailsProps {
  context: UserContext
  isSelected: boolean
}

export default function ContextDetails({
  context,
  isSelected,
}: ContextDetailsProps) {
  const surface = isSelected
    ? 'border-purple-500/20 bg-purple-500/[0.06] dark:border-violet-400/20 dark:bg-violet-500/10'
    : 'border-border/70 bg-muted/50 dark:border-zinc-800/80 dark:bg-zinc-900/60'

  if (!context.isActive) {
    return (
      <div
        className={cn(
          'flex items-start gap-2.5 rounded-2xl border p-3.5',
          surface
        )}
      >
        <FlaskConical
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-300"
        />
        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
          <strong className="text-foreground font-semibold">
            Contexto incubado.
          </strong>{' '}
          Ative quando estiver pronto para incluí-lo na sua rotina diária.
        </p>
      </div>
    )
  }

  const goal = context.dailyGoalChunks

  return (
    <dl
      className={cn(
        'grid grid-cols-2 gap-3 rounded-2xl border p-3.5 text-xs sm:text-sm',
        surface
      )}
    >
      <div className="space-y-1">
        <dt className="text-muted-foreground text-[11px] font-medium">
          Evolução CEFR
        </dt>
        <dd className="text-foreground flex items-center gap-1.5 font-bold">
          <span>{context.currentLevel}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 text-purple-600 dark:text-violet-400"
          />
          <span className="text-purple-700 dark:text-violet-300">
            {context.goalLevel}
          </span>
        </dd>
      </div>

      <div className="space-y-1">
        <dt className="text-muted-foreground text-[11px] font-medium">
          Meta diária
        </dt>
        <dd className="text-foreground flex items-center gap-1.5 font-bold tabular-nums">
          <Target
            aria-hidden="true"
            className="size-3.5 text-purple-600 dark:text-violet-400"
          />
          <span>
            {goal} {goal === 1 ? 'chunk' : 'chunks'}/dia
          </span>
        </dd>
      </div>
    </dl>
  )
}
