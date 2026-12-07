import { AlertCircle, Target } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ObjectiveView } from './objective-item'
import ObjectiveItem from './objective-item'

type StatusFilter = 'ALL' | 'ACTIVE' | 'RESOLVED' | 'ARCHIVED'

const FILTERS: { label: string; value: StatusFilter }[] = [
  { label: 'Todas', value: 'ALL' },
  { label: 'Ativas', value: 'ACTIVE' },
  { label: 'Resolvidas', value: 'RESOLVED' },
  { label: 'Arquivadas', value: 'ARCHIVED' },
]

const COLUMNS = [
  {
    type: 'GOAL',
    label: 'Metas',
    empty: 'Nenhuma meta neste filtro.',
    icon: Target,
    tone: 'bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200',
  },
  {
    type: 'DIFFICULTY',
    label: 'Dificuldades',
    empty: 'Nenhuma dificuldade neste filtro.',
    icon: AlertCircle,
    tone: 'bg-destructive/10 text-destructive',
  },
] as const

interface ObjectivesTabProps {
  isError: boolean
  isLoading: boolean
  objectives: (ObjectiveView & { type: string })[]
  onRetry: () => void
  userContextSlug: string
}

export default function ObjectivesTab({
  isError,
  isLoading,
  objectives,
  onRetry,
  userContextSlug,
}: ObjectivesTabProps) {
  const [status, setStatus] = useState<StatusFilter>('ALL')

  if (isLoading) {
    return (
      <div aria-busy="true" className="grid gap-4 md:grid-cols-2" role="status">
        <span className="sr-only">Carregando metas e dificuldades...</span>
        {['a', 'b'].map((key) => (
          <div
            className="bg-surface-container-high h-32 animate-pulse rounded-2xl motion-reduce:animate-none"
            key={key}
          />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div
        className="flex flex-col items-center gap-3 py-12 text-center"
        role="alert"
      >
        <p className="text-destructive text-sm font-medium">
          Não foi possível carregar as metas e dificuldades.
        </p>
        <Button onClick={onRetry} size="sm" variant="ghost">
          Tentar novamente
        </Button>
      </div>
    )
  }

  const manageHref = `/metas/${encodeURIComponent(userContextSlug)}`

  if (objectives.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="max-w-md space-y-1.5">
          <h3 className="font-heading text-heading-primary text-lg font-bold">
            Nenhuma meta ou dificuldade ainda
          </h3>
          <p className="text-description-primary text-sm">
            Registre o que você quer alcançar e onde sente dificuldade neste
            contexto.
          </p>
        </div>
        <Button
          className="text-primary-foreground h-11 rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover)"
          render={<Link href={manageHref} />}
        >
          Adicionar registros
        </Button>
      </div>
    )
  }

  const visible =
    status === 'ALL'
      ? objectives
      : objectives.filter((item) => item.status === status)

  function countOf(value: StatusFilter) {
    return value === 'ALL'
      ? objectives.length
      : objectives.filter((item) => item.status === value).length
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          aria-label="Filtrar por status"
          className="flex flex-wrap gap-2"
          role="group"
        >
          {FILTERS.map(({ label, value }) => {
            const isSelected = status === value

            return (
              <button
                aria-pressed={isSelected}
                className={cn(
                  'focus-visible:ring-ring rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors outline-none focus-visible:ring-2',
                  isSelected
                    ? 'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100'
                    : 'bg-card text-description-primary hover:bg-surface-container'
                )}
                key={value}
                onClick={() => setStatus(value)}
                type="button"
              >
                {label} <span className="tabular-nums">({countOf(value)})</span>
              </button>
            )
          })}
        </div>

        <Button
          className="text-primary-700 dark:text-secondary-300 rounded-full px-4 text-sm font-semibold"
          render={<Link href={manageHref} />}
          size="sm"
          variant="ghost"
        >
          Gerenciar registros
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {COLUMNS.map(({ type, label, empty, icon: Icon, tone }) => {
          const items = visible.filter((item) => item.type === type)

          return (
            <section
              aria-label={label}
              className="min-w-0 space-y-4"
              key={type}
            >
              <header className="flex items-center gap-3">
                <span
                  className={cn(
                    'flex size-8 items-center justify-center rounded-lg',
                    tone
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <h3 className="font-heading text-heading-primary text-base font-bold">
                  {label}
                </h3>
                <span className="text-text-tertiary text-sm">
                  {items.length}
                </span>
              </header>

              {items.length === 0 ? (
                <p className="text-description-primary py-4 text-center text-sm">
                  {empty}
                </p>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.id}>
                      <ObjectiveItem objective={item} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
