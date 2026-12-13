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
    <article className="border-border/90 bg-card space-y-2.5 rounded-2xl border p-5 shadow-2xs transition-colors hover:border-purple-500/30 dark:border-zinc-800/90">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-xs font-semibold',
            STATUS_TONE[objective.status] ?? STATUS_TONE.ARCHIVED
          )}
        >
          {STATUS_LABEL[objective.status] ?? objective.status}
        </span>

        <span className="text-muted-foreground text-xs tabular-nums">
          {isResolved && objective.resolvedAt
            ? `Resolvida em ${formatDate(objective.resolvedAt)}`
            : `Criada em ${formatDate(objective.createdAt)}`}
        </span>
      </div>

      <h3
        className={cn(
          'font-heading text-base font-bold wrap-break-word',
          isResolved ? 'text-muted-foreground' : 'text-card-foreground'
        )}
      >
        {objective.title}
      </h3>
      <p
        className={cn(
          'text-sm leading-relaxed wrap-break-word',
          isResolved
            ? 'text-muted-foreground line-through'
            : 'text-muted-foreground'
        )}
      >
        {objective.description}
      </p>
    </article>
  )
}
