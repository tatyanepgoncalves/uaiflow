import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import type { UserContextFlow } from '@/hooks/contexts/criar-contexto/use-user-context'
import { cn } from '@/lib/utils'
import { TABS } from '@/types/contexto'
import ButtonTabs from './button-tabs'

interface ContextShellProps {
  children: ReactNode
  description?: string
  flow: UserContextFlow
  id: number
  step: number
  title: string
}

const TOTAL_STEPS = TABS.length

export default function ContextShell({
  children,
  description,
  flow,
  id,
  step,
  title,
}: ContextShellProps) {
  const titleId = `context-shell-title-${id}`
  const isCompleted = flow.isCurrentStepComplete

  return (
    <section
      aria-labelledby={titleId}
      className="border-border/90 bg-card flex w-full flex-col gap-6 rounded-3xl border p-5 shadow-xs sm:p-7 dark:border-zinc-800/90"
    >
      <header className="border-border/70 flex flex-wrap items-start justify-between gap-x-4 gap-y-3 border-b pb-5">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-xl border text-sm font-bold transition-colors',
              isCompleted
                ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/20 dark:text-emerald-300'
                : 'border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300'
            )}
          >
            {isCompleted ? (
              <Check aria-hidden="true" className="size-4 stroke-3" />
            ) : (
              id
            )}
          </span>

          <div className="min-w-0 space-y-1">
            <h2
              className="font-heading text-card-foreground text-lg font-bold tracking-tight sm:text-xl"
              id={titleId}
            >
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                {description}
              </p>
            ) : null}
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-bold whitespace-nowrap text-purple-800 tabular-nums dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
          Passo {step} de {TOTAL_STEPS}
        </span>
      </header>

      <div>{children}</div>

      <ButtonTabs
        className="border-border/70 border-t pt-5"
        handleBackTab={flow.isFirstTab ? undefined : flow.handleBackTab}
        handleNextTab={flow.handleNextTab}
        handleResetDraft={flow.handleResetDraft}
        isLastTab={flow.isLastTab}
        isNextDisabled={flow.isNextDisabled}
        isSubmitting={flow.isSubmitting}
        submitLabel="Criar contexto"
      />
    </section>
  )
}
