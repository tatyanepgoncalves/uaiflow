import type { ReactNode } from 'react'

interface ContextShellProps {
  children: ReactNode
  description?: string
  id: number
  step: number
  title: string
}

export default function ContextShell({
  children,
  step,
  title,
  description,
  id,
}: ContextShellProps) {
  const titleId = `context-shell-title-${id}`

  return (
    <section
      aria-labelledby={titleId}
      className="bg-card text-card-foreground border-border shadow-primary-900/5 dark:border-outline-variant/40 dark:shadow-primary-950/40 w-full rounded-xl border p-6 shadow-lg md:p-8"
    >
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary-100 border-primary-300 text-primary-700 dark:bg-secondary-600/50 dark:border-secondary-400 dark:shadow-secondary-400/15 dark:text-secondary-100 flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold shadow-md">
            {id}
          </div>
          <div>
            <h2
              className="text-heading-primary text-body-lg font-semibold"
              id={titleId}
            >
              {title}
            </h2>
            <p className="text-sm text-zinc-800 dark:text-zinc-400">
              {description}
            </p>
          </div>
        </div>

        <span className="bg-tertiary-100 text-tertiary-700 border-tertiary-300 dark:bg-tertiary-950/40 dark:text-tertiary-400 dark:border-tertiary-500/40 shrink-0 rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap">
          Passo {step} de 4
        </span>
      </header>

      <div className="mt-6">{children}</div>
    </section>
  )
}
