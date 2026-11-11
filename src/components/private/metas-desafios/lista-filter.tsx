'use client'

import { useCallback } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Objectives } from '@/types/objectives'
import EmptyObjectives from './estado/empty-objectives'
import ErrorObjectives from './estado/error-objectives'
import LoadingObjectives from './estado/loading-objectives'
import ListObjectives from './list-objectives'

interface ListaFilterProps {
  editingDescription: string
  editingId: string | null
  filterType: 'GOAL' | 'DIFFICULTY' | undefined
  handleDelete: (id: string) => void
  handleSaveEdit: (id: string) => void
  handleStartEdit: (obj: Objectives) => void
  handleToggleStatus: (id: string, status: string) => void
  isDeleting: boolean
  isErrorObjectives: boolean
  isLoadingObjectives: boolean
  isUpdating: boolean
  objectives: Objectives[]
  setEditingDescription: (description: string) => void
  setEditingId: (id: string | null) => void
  setFilterType: (type: 'GOAL' | 'DIFFICULTY' | undefined) => void
}

export default function ListaFilter({
  filterType,
  setFilterType,
  isErrorObjectives,
  isLoadingObjectives,
  objectives,
  editingId,
  handleDelete,
  handleStartEdit,
  handleToggleStatus,
  isDeleting,
  isUpdating,
  handleSaveEdit,
  setEditingDescription,
  setEditingId,
  editingDescription,
}: ListaFilterProps) {
  const handleShowAll = useCallback(
    () => setFilterType(undefined),
    [setFilterType]
  )
  const handleShowGoals = useCallback(
    () => setFilterType('GOAL'),
    [setFilterType]
  )
  const handleShowDifficulties = useCallback(
    () => setFilterType('DIFFICULTY'),
    [setFilterType]
  )
  const filteredObjectives = filterType
    ? objectives.filter((objective) => objective.type === filterType)
    : objectives

  return (
    <Accordion className="max-w-3xl rounded-md border dark:border-border/25">
      <AccordionItem className="p-4">
        <AccordionTrigger>
          <h3 className="font-bold font-heading text-heading-primary text-xl">
            Registros Ativos
          </h3>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4">
            <div className="flex items-center justify-end">
              <div className="flex items-center gap-1.5 rounded-full border border-input bg-surface-container p-1">
                <Button
                  className={cn('h-8 rounded-full px-3 text-xs', {
                    'bg-card font-bold text-heading-primary shadow-xs':
                      !filterType,
                    'text-muted-foreground': filterType,
                  })}
                  onClick={handleShowAll}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  Todos
                </Button>
                <Button
                  className={cn('h-8 rounded-full px-3 text-xs', {
                    'bg-card font-bold text-heading-primary shadow-xs':
                      filterType === 'GOAL',
                    'text-muted-foreground': filterType !== 'GOAL',
                  })}
                  onClick={handleShowGoals}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  Metas
                </Button>
                <Button
                  className={cn('h-8 rounded-full px-3 text-xs', {
                    'bg-card font-bold text-heading-primary shadow-xs':
                      filterType === 'DIFFICULTY',
                    'text-muted-foreground': filterType !== 'DIFFICULTY',
                  })}
                  onClick={handleShowDifficulties}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  Dificuldades
                </Button>
              </div>
            </div>

            {isLoadingObjectives ? <LoadingObjectives /> : null}
            {isErrorObjectives ? <ErrorObjectives /> : null}

            {!(isLoadingObjectives || isErrorObjectives) &&
            filteredObjectives.length === 0 &&
            objectives.length === 0 ? (
              <EmptyObjectives text="Nenhum objetivo ou dificuldade cadastrado neste contexto." />
            ) : null}
            {!(isLoadingObjectives || isErrorObjectives) &&
            filteredObjectives.length === 0 &&
            objectives.length > 0 ? (
              <EmptyObjectives text="Nenhum registro encontrado para este filtro." />
            ) : null}
            {!(isLoadingObjectives || isErrorObjectives) &&
            filteredObjectives.length > 0 ? (
              <ListObjectives
                editingDescription={editingDescription}
                editingId={editingId}
                handleDelete={handleDelete}
                handleSaveEdit={handleSaveEdit}
                handleStartEdit={handleStartEdit}
                handleToggleStatus={handleToggleStatus}
                isDeleting={isDeleting}
                isUpdating={isUpdating}
                objectives={filteredObjectives}
                setEditingDescription={setEditingDescription}
                setEditingId={setEditingId}
              />
            ) : null}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
