import { FlaskConical } from 'lucide-react'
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
  const surface = isSelected ? 'bg-card' : 'bg-surface-container-low'

  if (!context.isActive) {
    return (
      <div className={cn('flex items-start gap-2 rounded-xl p-3', surface)}>
        <FlaskConical
          aria-hidden="true"
          className="text-warning-foreground dark:text-warning mt-0.5 size-4 shrink-0"
        />
        <p className="text-description-primary text-sm">
          <strong className="text-heading-primary font-semibold">
            Contexto incubado.
          </strong>{' '}
          Ative quando estiver pronto para incluí-lo na sua rotina.
        </p>
      </div>
    )
  }

  const goal = context.dailyGoalChunks

  return (
    <dl className={cn('space-y-2 rounded-xl p-3 text-sm', surface)}>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-description-primary">Nível atual</dt>
        <dd className="text-heading-primary font-semibold">
          {context.currentLevel}
        </dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-description-primary">Objetivo</dt>
        <dd className="text-primary-700 dark:text-secondary-300 font-semibold">
          {context.goalLevel}
        </dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-description-primary">Meta diária</dt>
        <dd className="text-heading-primary font-semibold">
          {goal} {goal === 1 ? 'chunk' : 'chunks'}
        </dd>
      </div>
    </dl>
  )
}
