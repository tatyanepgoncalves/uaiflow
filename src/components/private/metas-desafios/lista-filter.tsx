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
  'focus-visible:ring-ring cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all outline-none focus-visible:ring-2'

const activeFilterClass =
  'border-purple-600/60 bg-purple-500/15 text-purple-950 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/25 dark:text-violet-100'

const inactiveFilterClass =
  'border-border/80 bg-card text-muted-foreground hover:border-purple-500/35 hover:bg-purple-500/8 hover:text-foreground dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'

const subtleScrollClass =
  'min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(139,92,246,0.35)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-purple-500/30 hover:[&::-webkit-scrollbar-thumb]:bg-purple-500/50 [&::-webkit-scrollbar-track]:bg-transparent'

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
    <section
      aria-label="Registros"
      className="flex h-full min-h-0 flex-col gap-4"
    >
      {isReady && objectives.length > 0 ? (
        <div
        // className="border-border/80 bg-muted/30 flex shrink-0 flex-wrap gap-3 rounded-2xl border p-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/40"
        >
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
                    isSelected ? activeFilterClass : inactiveFilterClass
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

          <div className="flex flex-wrap items-center justify-between gap-2.5">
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
                      isSelected ? activeFilterClass : inactiveFilterClass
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
                className="text-muted-foreground hover:text-foreground h-8 shrink-0 cursor-pointer gap-1.5 rounded-full px-3 text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10"
                nativeButton={false}
                onClick={clearFilters}
                type="button"
                variant="ghost"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                <span>Limpar filtros</span>
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className={subtleScrollClass}>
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
      </div>
    </section>
  )
}
