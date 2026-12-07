'use client'

import { useState } from 'react'
import AddObjectiveDialog from '@/components/dialogs/add-objective-dialog'
import EmptyObjectives from '@/components/private/metas-desafios/estado/empty-objectives'
import ErrorObjectives from '@/components/private/metas-desafios/estado/error-objectives'
import LoadingObjectives from '@/components/private/metas-desafios/estado/loading-objectives'
import ListObjectives from '@/components/private/metas-desafios/list-objectives'
import type useObjectives from '@/components/private/metas-desafios/use-objectives'
import { cn } from '@/lib/utils'

type StatusFilter = 'ALL' | 'ACTIVE' | 'RESOLVED' | 'ARCHIVED'

const FILTERS: { label: string; value: StatusFilter }[] = [
  { label: 'Todas', value: 'ALL' },
  { label: 'Ativas', value: 'ACTIVE' },
  { label: 'Resolvidas', value: 'RESOLVED' },
  { label: 'Arquivadas', value: 'ARCHIVED' },
]

interface ObjectivesTabProps {
  flow: ReturnType<typeof useObjectives>
}

export default function ObjectivesTab({ flow }: ObjectivesTabProps) {
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const { isErrorObjectives, isLoadingObjectives, objectives } = flow

  const isReady = !(isLoadingObjectives || isErrorObjectives)
  const visible =
    status === 'ALL'
      ? objectives
      : objectives.filter(
          (item: { status: StatusFilter }) => item.status === status
        )

  function countOf(value: StatusFilter) {
    return value === 'ALL'
      ? objectives.length
      : objectives.filter(
          (item: { status: StatusFilter }) => item.status === value
        ).length
  }

  function handleStatusChange(e: React.MouseEvent<HTMLButtonElement>) {
    setStatus(e.currentTarget.value as StatusFilter)
  }

  async function handleSubmit(e: React.FormEvent) {
    const result = await flow.handleSubmit(e)
    return result === undefined ? false : result
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {isReady && objectives.length > 0 ? (
          <fieldset
            aria-label="Filtrar por status"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map(({ label, value }) => {
              const isSelected = status === value

              return (
                <button
                  aria-pressed={isSelected}
                  className={cn(
                    'focus-visible:ring-ring rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors outline-none focus-visible:ring-2',
                    isSelected
                      ? 'bg-primary-100 text-primary-800 dark:bg-primary-600 dark:text-primary-100'
                      : 'bg-card text-description-primary hover:bg-surface-container'
                  )}
                  key={value}
                  onClick={handleStatusChange}
                  type="button"
                  value={value}
                >
                  {label}{' '}
                  <span className="tabular-nums">({countOf(value)})</span>
                </button>
              )
            })}
          </fieldset>
        ) : (
          <span />
        )}

        <AddObjectiveDialog
          description={flow.description}
          handleSubmit={handleSubmit}
          isCreating={flow.isCreating}
          setDescription={flow.setDescription}
          setTitle={flow.setTitle}
          setType={flow.setType}
          title={flow.title}
          type={flow.type}
        />
      </div>

      {isLoadingObjectives ? <LoadingObjectives /> : null}
      {isErrorObjectives ? (
        <ErrorObjectives onRetry={flow.refetchObjectives} />
      ) : null}

      {isReady && objectives.length === 0 ? (
        <EmptyObjectives
          hint="Use o botão “Novo registro” para adicionar sua primeira meta ou dificuldade."
          text="Nenhum registro neste contexto ainda."
        />
      ) : null}

      {isReady && objectives.length > 0 ? (
        <ListObjectives
          editingDescription={flow.editingDescription}
          editingId={flow.editingId}
          handleDelete={flow.handleDelete}
          handleSaveEdit={flow.handleSaveEdit}
          handleStartEdit={flow.handleStartEdit}
          handleToggleStatus={flow.handleToggleStatus}
          isDeleting={flow.isDeleting}
          isUpdating={flow.isUpdating}
          objectives={visible}
          setEditingDescription={flow.setEditingDescription}
          setEditingId={flow.setEditingId}
        />
      ) : null}
    </div>
  )
}
