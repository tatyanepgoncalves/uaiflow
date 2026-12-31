import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import DeleteUserContext from '@/components/dialogs/delete-user-context'
import EditContextDialog from '@/components/dialogs/edit-context/edit-context-dialog'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'
import ContextActiveToggle from './context-active-toggle'

interface ContextDetailHeaderProps {
  context: UserContext
}

export default function ContextDetailHeader({
  context,
}: ContextDetailHeaderProps) {
  const { language } = context
  // biome-ignore lint/suspicious/noUnnecessaryConditions: em caso do accent ser null
  const flag = language.code ?? language.accent?.flag

  return (
    <header className="border-border/90 bg-card relative overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-7 dark:border-zinc-800/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <div className="max-w-3xl min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
              <span aria-hidden="true">{flag}</span>
              <span>
                {language.name}
                {language.accent ? ` • ${language.accent.name}` : ''}
              </span>
            </span>

            {context.isActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-emerald-500"
                />
                <span>Ativo</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-amber-500"
                />
                <span>Em incubação</span>
              </span>
            )}
          </div>

          <h1 className="font-heading text-card-foreground text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
              {context.title}
            </span>
          </h1>

          {context.description ? (
            <p className="text-muted-foreground text-sm leading-relaxed text-pretty sm:text-base">
              {context.description}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ContextActiveToggle context={context} />
          <EditContextDialog context={context} />
          {context.isActive ? (
            <Button
              className="h-10 shrink-0 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-5 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 sm:h-11 sm:text-sm"
              nativeButton={false}
              render={<Link href="/central-de-aprendizado" />}
            >
              <span>Praticar</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          ) : null}

          <DeleteUserContext context={context} slug={context.slug} />
        </div>
      </div>
    </header>
  )
}
