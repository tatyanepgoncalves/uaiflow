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
  onRetry: () => void
}

export default function ListaFilter({
  isErrorObjectives,
  isLoadingObjectives,
  objectives,
  onRetry,
  ...actions
}: ListaFilterProps) {
  const isReady = !(isLoadingObjectives || isErrorObjectives)

  return (
    <section aria-labelledby="registros-title" className="min-w-0 space-y-6">
      <h2
        className="font-heading text-heading-primary text-xl font-bold"
        id="registros-title"
      >
        Registros
      </h2>

      {isLoadingObjectives ? <LoadingObjectives /> : null}
      {isErrorObjectives ? <ErrorObjectives onRetry={onRetry} /> : null}

      {isReady && objectives.length === 0 ? (
        <EmptyObjectives
          hint="Use o formulário para adicionar sua primeira meta ou dificuldade."
          text="Nenhum registro neste contexto ainda."
        />
      ) : null}

      {isReady && objectives.length > 0 ? (
        <ListObjectives objectives={objectives} {...actions} />
      ) : null}
    </section>
  )
}
