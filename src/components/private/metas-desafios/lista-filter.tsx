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
import EmptyObjectives from './empty-objectives'
import ErrorObjectives from './error-objectives'
import ListObjectives from './list-objectives'
import LoadingObjectives from './loading-objectives'

interface ListaFilterProps {
  filterType: 'GOAL' | 'DIFFICULTY' | undefined
  isErrorObjectives: boolean
  isLoadingObjectives: boolean
  objectives: Objectives[]
  setFilterType: (type: 'GOAL' | 'DIFFICULTY' | undefined) => void
}

export default function ListaFilter({
  filterType,
  setFilterType,
  isErrorObjectives,
  isLoadingObjectives,
  objectives,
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

  return (
    <Accordion>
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
            objectives.length === 0 ? (
              <EmptyObjectives />
            ) : null}
            {!(isLoadingObjectives || isErrorObjectives) &&
            objectives.length > 0 ? (
              <ListObjectives objectives={objectives} />
            ) : null}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
