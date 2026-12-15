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
  editingTitle: string
  handleDelete: (id: string) => void
  handleSaveEdit: (id: string) => void
  handleStartEdit: (obj: Objectives) => void
  handleToggleStatus: (id: string, status: string) => void
  isDeleting: boolean
  isUpdating: boolean
  setEditingDescription: (description: string) => void
  setEditingId: (id: string | null) => void
  setEditingTitle: (title: string) => void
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
    tone: 'border-purple-500/25 bg-purple-500/12 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/20 dark:text-violet-300',
  },
  {
    type: 'DIFFICULTY',
    label: 'Dificuldades',
    emptyText: 'Nenhuma dificuldade cadastrada.',
    icon: AlertCircle,
    tone: 'border-rose-500/25 bg-rose-500/12 text-rose-700 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-300',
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
    <div className={cn('grid gap-6 lg:gap-8', gridClass)}>
      {columns.map(({ type, label, emptyText, icon: Icon, tone }) => {
        const items = grouped[type]

        return (
          <section
            aria-label={label}
            className="border-border/80 bg-muted/25 flex min-w-0 flex-col gap-4 rounded-2xl border p-4 sm:p-5 dark:border-zinc-800/80 dark:bg-zinc-900/35"
            key={type}
          >
            <header className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'flex size-8 items-center justify-center rounded-xl border',
                    tone
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight">
                  {label}
                </h3>
              </div>

              <span className="border-border/80 bg-card text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums dark:border-zinc-800">
                {items.length}
              </span>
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
