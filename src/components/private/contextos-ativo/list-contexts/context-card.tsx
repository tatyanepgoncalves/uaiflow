'use client'

import { Check } from 'lucide-react'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/types'
import ContextDetails from './context-details'
import ContextFooter from './context-footer'
import ContextStatus from './context-status'

interface ContextCardProps {
  context: UserContext
  isSelected: boolean
  setSelectedContextId: (contextId: string) => void
}

export default function ContextCard({
  context,
  isSelected,
  setSelectedContextId,
}: ContextCardProps) {
  const selectContext = useCallback(
    () => setSelectedContextId(context.id),
    [context.id, setSelectedContextId]
  )
  const title = context.title || context.name
  const accentName = context.language.accent.name

  return (
    <article
      className={cn(
        'relative flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-shadow hover:shadow-md dark:border-white/10',
        isSelected && 'border-primary/50 ring-1 ring-primary/20'
      )}
    >
      {isSelected ? (
        <span className="absolute top-0 left-5 rounded-b-full bg-primary px-3 py-1 font-semibold text-primary-foreground text-xs shadow-sm">
          <Check aria-hidden="true" className="mr-1 inline size-3.5" />
          Em foco
        </span>
      ) : null}

      <header
        className={cn(
          'flex min-w-0 items-start justify-between gap-3',
          isSelected && 'mt-4'
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="shrink-0 text-xl">
            {context.language.accent.flag}
          </span>
          <div className="min-w-0">
            <p className="truncate text-muted-foreground text-sm">
              {context.language.name}
              {accentName ? ` (${accentName})` : ''}
            </p>
            <ContextStatus isActive={context.isActive} />
          </div>
        </div>

        <button
          aria-label={
            isSelected
              ? `Contexto selecionado: ${title}`
              : `Selecionar contexto: ${title}`
          }
          aria-pressed={isSelected}
          className={cn(
            'shrink-0 rounded-full border px-3 py-1 font-semibold text-sm transition-colors',
            isSelected
              ? 'border-primary/30 bg-primary/10 text-primary'
              : 'border-border bg-muted text-muted-foreground hover:border-primary/40 dark:border-white/10'
          )}
          onClick={selectContext}
          type="button"
        >
          {context.goalLevel}
        </button>
      </header>

      <div className="mt-4 space-y-2">
        <h2 className="font-bold text-base leading-snug">{title}</h2>
        {context.description ? (
          <p className="line-clamp-4 text-muted-foreground text-sm leading-relaxed">
            {context.description}
          </p>
        ) : null}
      </div>

      <ContextDetails context={context} />

      {context.interests.length > 0 && (
        <div className="mt-4 flex min-w-0 flex-wrap gap-1.5">
          {context.interests.map((interest) => (
            <span
              className="wrap-break-word max-w-full rounded-md border border-primary/15 bg-primary/5 px-2 py-1 text-primary text-xs"
              key={interest}
            >
              #{interest}
            </span>
          ))}
        </div>
      )}

      {context.difficultyNotes.length > 0 && (
        <p className="mt-3 text-muted-foreground text-xs">
          <span className="font-medium text-foreground">
            Pontos de atenção:{' '}
          </span>
          {context.difficultyNotes.join(' · ')}
        </p>
      )}

      <ContextFooter context={context} />
    </article>
  )
}
