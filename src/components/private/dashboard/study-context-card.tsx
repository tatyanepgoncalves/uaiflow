import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

interface StudyContextCardProps {
  context: UserContext
}

export default function StudyContextCard({ context }: StudyContextCardProps) {
  const { language } = context
  const flag = language.flag ?? language.accent?.flag ?? language.code
  const interests = context.interests ?? []

  return (
    <article className="bg-card space-y-5 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="bg-primary-100 text-primary-700 dark:bg-secondary-600/40 dark:text-secondary-200 rounded-full px-3 py-1 text-xs font-semibold">
          {flag} {language.name}
        </span>
        <span className="bg-surface-container text-description-primary rounded-full px-3 py-1 text-xs font-semibold">
          {context.currentLevel} → {context.goalLevel}
        </span>
        {context.isActive ? null : (
          <span className="bg-warning/15 text-warning-foreground dark:text-warning rounded-full px-3 py-1 text-xs font-semibold">
            Em incubação
          </span>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="font-heading text-heading-primary text-xl leading-snug font-bold">
          {context.title}
        </h3>
        {context.description ? (
          <p className="text-description-primary text-sm leading-relaxed">
            {context.description}
          </p>
        ) : null}
      </div>

      {interests.length > 0 ? (
        <ul aria-label="Interesses" className="flex flex-wrap gap-1.5">
          {interests.map((interest) => (
            <li
              className="bg-surface-container-low text-description-primary rounded-full px-3 py-1 text-xs"
              key={interest}
            >
              {interest}
            </li>
          ))}
        </ul>
      ) : null}

      {context.isActive ? (
        <Button
          className="text-primary-foreground h-11 w-full rounded-full bg-(image:--gradient-brand) hover:bg-(image:--gradient-brand-hover) sm:w-auto sm:px-6"
          render={<Link href="/central-de-aprendizado" />}
        >
          Iniciar prática
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      ) : (
        <p className="text-description-primary text-sm">
          Ative este contexto em{' '}
          <Link
            className="text-primary-700 dark:text-secondary-300 font-semibold underline-offset-4 hover:underline"
            href="/contextos"
          >
            Meus contextos
          </Link>{' '}
          para começar a praticar e acompanhar a meta diária.
        </p>
      )}
    </article>
  )
}
