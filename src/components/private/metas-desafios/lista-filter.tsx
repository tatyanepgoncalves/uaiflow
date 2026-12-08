'use client'

import { RotateCcw } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Objectives } from '@/types/objectives'
import EmptyObjectives from './estado/empty-objectives'
import ErrorObjectives from './estado/error-objectives'
import LoadingObjectives from './estado/loading-objectives'
import type { ObjectiveActions } from './list-objectives'
import ListObjectives from './list-objectives'

interface ListaFilterProps extends ObjectiveActions {
  filterType: Objectives['type'] | undefined
  isErrorObjectives: boolean
  isLoadingObjectives: boolean
  objectives: Objectives[]
  onRetry: () => void
  setFilterType: (type: Objectives['type'] | undefined) => void
}

type TypeFilter = Objectives['type'] | 'ALL'
type StatusFilter = Objectives['status'] | 'ALL'

const TYPE_FILTERS: { label: string; value: TypeFilter }[] = [
  { label: 'Todos', value: 'ALL' },
  { label: 'Metas', value: 'GOAL' },
  { label: 'Dificuldades', value: 'DIFFICULTY' },
]

const STATUS_FILTERS: { label: string; value: StatusFilter }[] = [
  { label: 'Todos os status', value: 'ALL' },
  { label: 'Ativas', value: 'ACTIVE' },
  { label: 'Resolvidas', value: 'RESOLVED' },
  { label: 'Arquivadas', value: 'ARCHIVED' },
]

const filterButtonClass =
  'focus-visible:ring-ring rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors outline-none focus-visible:ring-2'

export default function ListaFilter({
  filterType,
  isErrorObjectives,
  isLoadingObjectives,
  objectives,
  onRetry,
  setFilterType,
  ...actions
}: ListaFilterProps) {
  const isReady = !(isLoadingObjectives || isErrorObjectives)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL')

  const visibleObjectives = objectives.filter(
    (objective) =>
      (filterType === undefined || objective.type === filterType) &&
      (statusFilter === 'ALL' || objective.status === statusFilter)
  )

  const hasActiveFilters = filterType !== undefined || statusFilter !== 'ALL'

  function handleTypeFilterChange(event: MouseEvent<HTMLButtonElement>) {
    const value = event.currentTarget.value as TypeFilter
    setFilterType(value === 'ALL' ? undefined : value)
  }

  function handleStatusFilterChange(event: MouseEvent<HTMLButtonElement>) {
    setStatusFilter(event.currentTarget.value as StatusFilter)
  }

  function clearFilters() {
    setFilterType(undefined)
    setStatusFilter('ALL')
  }

  return (
    <section aria-label="Registros" className="min-w-0 space-y-6">
      {isReady && objectives.length > 0 ? (
        <div className="flex flex-col gap-4">
          <fieldset
            aria-label="Filtrar por tipo"
            className="flex flex-wrap gap-2"
          >
            {TYPE_FILTERS.map(({ label, value }) => {
              const isSelected = (filterType ?? 'ALL') === value

              return (
                <button
                  aria-pressed={isSelected}
                  className={cn(
                    filterButtonClass,
                    isSelected
                      ? 'bg-primary-100 text-primary-800 dark:bg-primary-600 dark:text-primary-100'
                      : 'bg-card text-description-primary hover:bg-surface-container'
                  )}
                  key={value}
                  onClick={handleTypeFilterChange}
                  type="button"
                  value={value}
                >
                  {label}
                </button>
              )
            })}
          </fieldset>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <fieldset
              aria-label="Filtrar por status"
              className="flex flex-wrap gap-2"
            >
              {STATUS_FILTERS.map(({ label, value }) => {
                const isSelected = statusFilter === value
                const count =
                  value === 'ALL'
                    ? objectives.length
                    : objectives.filter(
                        (objective) => objective.status === value
                      ).length

                return (
                  <button
                    aria-pressed={isSelected}
                    className={cn(
                      filterButtonClass,
                      isSelected
                        ? 'bg-primary-100 text-primary-800 dark:bg-primary-600 dark:text-primary-100'
                        : 'bg-card text-description-primary hover:bg-surface-container'
                    )}
                    key={value}
                    onClick={handleStatusFilterChange}
                    type="button"
                    value={value}
                  >
                    {label} <span className="tabular-nums">({count})</span>
                  </button>
                )
              })}
            </fieldset>

            {hasActiveFilters ? (
              <Button
                className="text-muted-foreground hover:text-foreground h-8 shrink-0 rounded-full px-3"
                onClick={clearFilters}
                type="button"
                variant="ghost"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                Limpar filtros
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      {isLoadingObjectives ? <LoadingObjectives /> : null}
      {isErrorObjectives ? <ErrorObjectives onRetry={onRetry} /> : null}

      {isReady && objectives.length === 0 ? (
        <EmptyObjectives
          hint="Use o formulário para adicionar sua primeira meta ou dificuldade."
          text="Nenhum registro neste contexto ainda."
        />
      ) : null}

      {isReady && objectives.length > 0 && visibleObjectives.length === 0 ? (
        <EmptyObjectives text="Nenhum registro corresponde aos filtros selecionados." />
      ) : null}

      {isReady && visibleObjectives.length > 0 ? (
        <ListObjectives
          objectives={visibleObjectives}
          typeFilter={filterType}
          {...actions}
        />
      ) : null}
    </section>
  )
}
