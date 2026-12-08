import { AlertCircle, Target } from 'lucide-react'
import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import type { Objectives } from '@/types/objectives'
import EmptyObjectives from './estado/empty-objectives'
import ObjectiveCard from './objectives-card'

type ObjectiveType = 'GOAL' | 'DIFFICULTY'

export interface ObjectiveActions {
  editingDescription: string
  editingId: string | null
  handleDelete: (id: string) => void
  handleSaveEdit: (id: string) => void
  handleStartEdit: (obj: Objectives) => void
  handleToggleStatus: (id: string, status: string) => void
  isDeleting: boolean
  isUpdating: boolean
  setEditingDescription: (description: string) => void
  setEditingId: (id: string | null) => void
}

interface ListObjectivesProps extends ObjectiveActions {
  objectives: Objectives[]
  typeFilter?: ObjectiveType
}

const COLUMNS = [
  {
    type: 'GOAL',
    label: 'Metas',
    emptyText: 'Nenhuma meta cadastrada.',
    icon: Target,
    tone: 'bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200',
  },
  {
    type: 'DIFFICULTY',
    label: 'Dificuldades',
    emptyText: 'Nenhuma dificuldade cadastrada.',
    icon: AlertCircle,
    tone: 'bg-destructive/10 text-destructive',
  },
] as const satisfies ReadonlyArray<{
  type: ObjectiveType
  label: string
  emptyText: string
  icon: typeof Target
  tone: string
}>

export default function ListObjectives({
  objectives,
  typeFilter,
  ...actions
}: ListObjectivesProps) {
  const grouped = useMemo(
    () => ({
      GOAL: objectives.filter((o) => o.type === 'GOAL'),
      DIFFICULTY: objectives.filter((o) => o.type === 'DIFFICULTY'),
    }),
    [objectives]
  )

  const columns = typeFilter
    ? COLUMNS.filter((column) => column.type === typeFilter)
    : COLUMNS
  const gridClass = typeFilter ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'

  return (
    <div className={cn('grid gap-8', gridClass)}>
      {columns.map(({ type, label, emptyText, icon: Icon, tone }) => {
        const items = grouped[type]

        return (
          <section
            aria-label={label}
            className="flex min-w-0 flex-col gap-4"
            key={type}
          >
            <header className="flex items-center gap-3">
              <span
                className={cn(
                  'flex size-8 items-center justify-center rounded-lg',
                  tone
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <h3 className="font-heading text-heading-primary text-base font-bold">
                {label}
              </h3>
              <span className="text-text-tertiary text-sm">{items.length}</span>
            </header>

            {items.length === 0 ? (
              <EmptyObjectives compact text={emptyText} />
            ) : (
              <ul className="space-y-3">
                {items.map((objective) => (
                  <li key={objective.id}>
                    <ObjectiveCard objective={objective} {...actions} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}
