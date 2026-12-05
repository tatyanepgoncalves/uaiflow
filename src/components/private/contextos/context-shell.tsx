import type { ReactNode } from 'react'
import { TABS } from '@/types/contexto'
import ButtonTabs from './button-tabs'
import type { UserContextFlow } from './hooks/use-user-context'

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

  return (
    <section aria-labelledby={titleId} className="flex w-full flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="bg-primary-100 text-primary-700 dark:bg-secondary-600/50 dark:text-secondary-100 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
          >
            {id}
          </span>

          <div className="min-w-0">
            <h2
              className="text-heading-primary text-lg leading-7 font-semibold"
              id={titleId}
            >
              {title}
            </h2>
            {description ? (
              <p className="text-description-primary text-sm">{description}</p>
            ) : null}
          </div>
        </div>

        <span className="bg-tertiary-100 text-tertiary-700 dark:bg-tertiary-950/40 dark:text-tertiary-400 shrink-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap">
          Passo {step} de {TOTAL_STEPS}
        </span>
      </header>

      <div>{children}</div>

      <ButtonTabs
        className="pt-0"
        handleBackTab={flow.isFirstTab ? undefined : flow.handleBackTab}
        handleNextTab={flow.handleNextTab}
        isLastTab={flow.isLastTab}
        isNextDisabled={flow.isNextDisabled}
        isSubmitting={flow.isSubmitting}
        submitLabel="Criar contexto"
      />
    </section>
  )
}
