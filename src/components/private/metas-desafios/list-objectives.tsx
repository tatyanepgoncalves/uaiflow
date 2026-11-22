import {
  AlertCircle,
  Target,
} from 'lucide-react'
import {  useMemo } from 'react'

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
}

const COLUMNS = [
  {
    type: 'GOAL',
    label: 'Metas',
    emptyText: 'Nenhuma meta cadastrada.',
    icon: Target,
    tone: 'bg-primary/10 text-primary',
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
  ...actions
}: ListObjectivesProps) {
  // Uma única requisição; a separação por tipo é feita no cliente.
  const grouped = useMemo(
    () => ({
      GOAL: objectives.filter((o) => o.type === 'GOAL'),
      DIFFICULTY: objectives.filter((o) => o.type === 'DIFFICULTY'),
    }),
    [objectives]
  )

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {COLUMNS.map(({ type, label, emptyText, icon: Icon, tone }) => {
        const items = grouped[type]

        return (
          <section
            aria-label={label}
            className="flex min-w-0 flex-col gap-3"
            key={type}
          >
            <header className="flex items-center gap-2">
              <span
                className={cn(
                  'flex size-8 items-center justify-center rounded-xl',
                  tone
                )}
              >
                <Icon className="size-4" />
              </span>
              <h4 className="font-bold font-heading text-heading-primary text-base">
                {label}
              </h4>
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 font-semibold text-xs',
                  tone
                )}
              >
                {items.length}
              </span>
            </header>

            {items.length === 0 ? (
              <EmptyObjectives text={emptyText} />
            ) : (
              <div className="grid gap-3">
                {items.map((objective) => (
                  <ObjectiveCard
                    key={objective.id}
                    objective={objective}
                    {...actions}
                  />
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}