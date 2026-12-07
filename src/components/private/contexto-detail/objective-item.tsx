import { cn } from '@/lib/utils'

const STATUS_LABEL: Record<string, string> = {
  ACTIVE: 'Ativa',
  RESOLVED: 'Resolvida',
  ARCHIVED: 'Arquivada',
}

const STATUS_TONE: Record<string, string> = {
  ACTIVE:
    'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100',
  RESOLVED: 'bg-success/15 text-success-foreground dark:text-success',
  ARCHIVED: 'bg-surface-container text-description-primary',
}

const dateFormat = new Intl.DateTimeFormat('pt-BR')

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

export interface ObjectiveView {
  createdAt: string
  description: string
  id: string
  resolvedAt?: string | null
  status: string
  title: string
}

export default function ObjectiveItem({
  objective,
}: {
  objective: ObjectiveView
}) {
  const isResolved = objective.status === 'RESOLVED'

  return (
    <article className="bg-card space-y-2 rounded-2xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-xs font-semibold',
            STATUS_TONE[objective.status] ?? STATUS_TONE.ARCHIVED
          )}
        >
          {STATUS_LABEL[objective.status] ?? objective.status}
        </span>

        <span className="text-text-tertiary text-xs">
          {isResolved && objective.resolvedAt
            ? `Resolvida em ${formatDate(objective.resolvedAt)}`
            : `Criada em ${formatDate(objective.createdAt)}`}
        </span>
      </div>

      <h3
        className={cn(
          'text-base font-semibold wrap-break-word',
          isResolved ? 'text-text-tertiary' : 'text-heading-primary'
        )}
      >
        {objective.title}
      </h3>
      <p
        className={cn(
          'text-sm leading-relaxed wrap-break-word',
          isResolved
            ? 'text-text-tertiary line-through'
            : 'text-description-primary'
        )}
      >
        {objective.description}
      </p>
    </article>
  )
}
