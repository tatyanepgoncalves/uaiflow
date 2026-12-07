'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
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
  const { language, title } = context
  const accentName = language.accent?.name
  const flag = language.flag ?? language.accent?.flag ?? language.code
  const interests = context.interests ?? []

  function handleSelect() {
    setSelectedContextId(context.id)
  }

  return (
    <article
      className={cn(
        'flex h-full min-w-0 flex-col gap-4 rounded-lg p-5 transition-colors',
        isSelected
          ? 'bg-card shadow-md dark:shadow-white/15'
          : 'border border-zinc-200 dark:border-zinc-800'
      )}
    >
      <header className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="shrink-0 text-2xl">
            {flag}
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="text-description-primary truncate text-sm">
              {language.name}
              {accentName ? ` (${accentName})` : ''}
            </p>
            <ContextStatus isActive={context.isActive} />
          </div>
        </div>

        <Button
          className="text-primary-700 dark:text-primary-300 -mr-2 shrink-0 rounded-full px-3 text-xs font-semibold"
          render={
            <Link href={`/contextos/${encodeURIComponent(context.slug)}`} />
          }
          size="sm"
          variant="ghost"
        >
          Detalhes
        </Button>
      </header>

      <div className="space-y-2">
        <h2 className="font-heading text-heading-primary text-lg leading-snug font-bold wrap-break-word">
          {title}
        </h2>
        {context.description ? (
          <p className="text-description-primary line-clamp-4 text-sm leading-relaxed">
            {context.description}
          </p>
        ) : null}
      </div>

      <ContextDetails context={context} isSelected={isSelected} />

      {interests.length > 0 ? (
        <ul aria-label="Interesses" className="flex flex-wrap gap-x-3 gap-y-1">
          {interests.map((interest) => (
            <li
              className="text-text-tertiary text-xs wrap-break-word"
              key={interest}
            >
              #{interest}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto space-y-3">
        <ContextFooter context={context} />

        {isSelected ? (
          <p className="text-primary-800 dark:text-secondary-200 flex items-center gap-1.5 text-sm font-semibold">
            <Check aria-hidden="true" className="size-4" />
            Em foco
          </p>
        ) : (
          <Button
            className="bg-surface-container text-heading-primary hover:bg-surface-container-high h-10 w-full rounded-full"
            onClick={handleSelect}
            type="button"
            variant="ghost"
          >
            Definir como foco
          </Button>
        )}
      </div>
    </article>
  )
}
