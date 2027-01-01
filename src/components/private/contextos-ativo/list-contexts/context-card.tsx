'use client'

import { Check, Sparkles } from 'lucide-react'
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
  const flag = language.flag || language.code
  // biome-ignore lint/suspicious/noUnnecessaryConditions: it's necessary em caso de não ter selecionado sotaque
  const accent = language.accent?.name ?? 'não definido'
  const interests = context.interests ?? []

  function handleSelect() {
    setSelectedContextId(context.id)
  }

  return (
    <article
      className={cn(
        'group bg-card relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border transition-all duration-200 hover:-translate-y-0.5',
        isSelected
          ? 'border-purple-500/50 shadow-lg ring-2 shadow-purple-950/10 ring-purple-500/20 dark:border-violet-400/50 dark:shadow-purple-950/35 dark:ring-violet-400/20'
          : 'border-border/90 hover:border-purple-500/35 hover:shadow-md dark:border-zinc-800/90'
      )}
    >
      {/* Faixa superior indicadora de foco */}
      <div
        aria-hidden="true"
        className={cn(
          'h-1.5 w-full transition-opacity duration-200',
          isSelected
            ? 'bg-linear-to-r from-purple-600 via-violet-500 to-indigo-500 opacity-100'
            : 'bg-linear-to-r from-purple-500/40 to-violet-500/40 opacity-0 group-hover:opacity-100'
        )}
      />

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <header className="flex min-w-0 items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-muted/70 flex size-11 shrink-0 items-center justify-center rounded-2xl text-2xl"
            >
              {flag}
            </span>
            <div className="min-w-0 space-y-1">
              <p className="text-muted-foreground truncate text-xs font-semibold sm:text-sm">
                {language.name}
                {accent ? ` (${accent})` : ''}
              </p>
              <ContextStatus isActive={context.isActive} />
            </div>
          </div>

          <Button
            className="shrink-0 rounded-xl px-3 text-xs font-semibold text-purple-700 hover:bg-purple-500/10 dark:text-violet-300 dark:hover:bg-violet-500/15"
            nativeButton={false}
            render={
              <Link href={`/contextos/${encodeURIComponent(context.slug)}`} />
            }
            size="sm"
            variant="ghost"
          >
            Detalhes
          </Button>
        </header>

        <div className="min-w-0 space-y-2">
          <h2 className="font-heading text-card-foreground text-lg leading-snug font-extrabold tracking-tight wrap-break-word sm:text-xl">
            {title}
          </h2>
          {context.description ? (
            <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
              {context.description}
            </p>
          ) : null}
        </div>

        <ContextDetails context={context} isSelected={isSelected} />

        {interests.length > 0 ? (
          <ul aria-label="Interesses" className="flex flex-wrap gap-1.5">
            {interests.map((interest) => (
              <li
                className="rounded-full border border-purple-500/15 bg-purple-500/6 px-2.5 py-0.5 text-[11px] font-medium wrap-break-word text-zinc-700 dark:border-violet-400/15 dark:bg-violet-500/10 dark:text-zinc-300"
                key={interest}
              >
                #{interest}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="border-border/70 mt-auto space-y-3 border-t pt-4">
          <ContextFooter context={context} />

          {isSelected ? (
            <div className="flex items-center justify-center gap-1.5 rounded-xl border border-purple-500/25 bg-purple-500/10 py-2 text-xs font-bold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
              <Sparkles aria-hidden="true" className="size-3.5" />
              <Check aria-hidden="true" className="size-3.5" />
              <span>Contexto em foco</span>
            </div>
          ) : (
            <Button
              className="border-border/90 h-10 w-full rounded-xl text-xs font-semibold transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-800 dark:hover:text-violet-200"
              nativeButton={false}
              onClick={handleSelect}
              type="button"
              variant="outline"
            >
              Definir como foco
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
