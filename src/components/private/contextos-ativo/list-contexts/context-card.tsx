'use client'

import { Check, EllipsisVertical } from 'lucide-react'
import Link from 'next/link'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/user-context'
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

  const { title } = context
  const accentName = context.language.accent?.name
  const flag = context.language.accent?.flag ?? context.language.code
  const interests = context.interests ?? []

  return (
    <article
      className={cn(
        'border-border bg-card text-card-foreground relative flex min-w-0 flex-col rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md dark:border-white/10',
        isSelected && 'border-primary/50 ring-primary/20 ring-1'
      )}
    >
      {isSelected ? (
        <span className="bg-primary text-primary-foreground absolute top-0 left-5 rounded-b-full px-3 py-1 text-xs font-semibold shadow-sm">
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
          <span
            aria-hidden="true"
            className="shrink-0 text-xl font-bold tracking-wider"
          >
            {flag}
          </span>
          <div className="min-w-0">
            <p className="text-muted-foreground truncate text-sm">
              {context.language.name}
              {accentName ? ` (${accentName})` : ''}
            </p>
            <ContextStatus isActive={context.isActive} />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2">
          <button
            aria-label={
              isSelected
                ? `Contexto selecionado: ${title}`
                : `Selecionar contexto: ${title}`
            }
            aria-pressed={isSelected}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1 text-sm font-semibold transition-colors',
              isSelected
                ? 'border-primary/30 bg-primary/10 text-primary'
                : 'border-border bg-muted text-muted-foreground hover:border-primary/40 dark:border-white/10'
            )}
            onClick={selectContext}
            type="button"
          >
            {context.goalLevel}
          </button>

          <Link href={`/contextos/${context.slug}`}>
            <EllipsisVertical className="text-muted-foreground size-3 shrink-0" />
          </Link>
        </div>
      </header>

      <div className="mt-4 space-y-2">
        <h2 className="text-base leading-snug font-bold">{title}</h2>
        {context.description ? (
          <p className="text-muted-foreground line-clamp-4 text-sm leading-relaxed">
            {context.description}
          </p>
        ) : null}
      </div>

      <ContextDetails context={context} />

      {interests.length > 0 && (
        <div className="mt-4 flex min-w-0 flex-wrap gap-1.5">
          {interests.map((interest) => (
            <span
              className="border-primary/15 bg-primary/5 text-primary max-w-full rounded-md border px-2 py-1 text-xs wrap-break-word"
              key={interest}
            >
              #{interest}
            </span>
          ))}
        </div>
      )}

      <ContextFooter context={context} />
    </article>
  )
}
