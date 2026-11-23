'use client'

import type { Objectives } from '@/types/objectives'
import EmptyObjectives from './estado/empty-objectives'
import ErrorObjectives from './estado/error-objectives'
import LoadingObjectives from './estado/loading-objectives'
import type { ObjectiveActions } from './list-objectives'
import ListObjectives from './list-objectives'

interface ListaFilterProps extends ObjectiveActions {
  isErrorObjectives: boolean
  isLoadingObjectives: boolean
  objectives: Objectives[]
}

export default function ListaFilter({
  isErrorObjectives,
  isLoadingObjectives,
  objectives,
  ...actions
}: ListaFilterProps) {
  const isReady = !(isLoadingObjectives || isErrorObjectives)

  return (
    <section
      aria-labelledby="registros-title"
      className="dark:border-border/25 min-w-0 space-y-4 rounded-md border p-4"
    >
      <h3
        className="font-heading text-heading-primary text-xl font-bold"
        id="registros-title"
      >
        Registros
      </h3>

      {isLoadingObjectives ? <LoadingObjectives /> : null}
      {isErrorObjectives ? <ErrorObjectives /> : null}

      {isReady && objectives.length === 0 ? (
        <EmptyObjectives text="Nenhuma meta ou dificuldade cadastrada neste contexto." />
      ) : null}

      {isReady && objectives.length > 0 ? (
        <ListObjectives objectives={objectives} {...actions} />
      ) : null}
    </section>
  )
}
