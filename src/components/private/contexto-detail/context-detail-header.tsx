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
  const flag = language.flag ?? language.accent?.flag ?? language.code

  return (
    <header className="space-y-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 rounded-full px-3 py-1 text-xs font-semibold">
              <span aria-hidden="true">{flag}</span> {language.name}
              {language.accent ? ` • ${language.accent.name}` : ''}
            </span>

            {context.isActive ? (
              <span className="bg-success/15 text-success-foreground dark:text-success rounded-full px-3 py-1 text-xs font-semibold">
                Ativo
              </span>
            ) : (
              <span className="bg-warning/15 text-warning-foreground dark:text-warning rounded-full px-3 py-1 text-xs font-semibold">
                Em incubação
              </span>
            )}
          </div>

          <h1 className="font-heading text-heading-primary text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            {context.title}
          </h1>

          {context.description ? (
            <p className="text-description-primary text-sm leading-relaxed sm:text-base">
              {context.description}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ContextActiveToggle context={context} />
          <EditContextDialog context={context} />
          {context.isActive ? (
            <Button
              className="h-11 shrink-0 rounded-full bg-(image:--gradient-brand) px-6 text-white hover:bg-(image:--gradient-brand-hover)"
              render={<Link href="/central-de-aprendizado" />}
            >
              Praticar
              <ArrowRight aria-hidden="true" className="ml-2 size-4" />
            </Button>
          ) : null}

          <DeleteUserContext context={context} slug={context.slug} />
        </div>
      </div>
    </header>
  )
}
