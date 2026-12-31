import { ArrowRight, Compass, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { UserContext } from '@/types/user-context'

interface StudyContextCardProps {
  context: UserContext
}

export default function StudyContextCard({ context }: StudyContextCardProps) {
  const { language } = context
  const flag = language.flag ?? language.accent.flag ?? language.code
  const interests = context.interests ?? []

  return (
    <article className="border-border/90 bg-card relative overflow-hidden rounded-3xl border shadow-xs transition-all duration-200 hover:border-purple-500/35 dark:border-zinc-800/90">
      {/* Faixa superior decorativa */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-linear-to-r from-purple-600 via-violet-500 to-indigo-500"
      />

      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 text-xs font-bold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/20 dark:text-violet-200">
              <span className="text-sm">{flag}</span>
              <span>{language.name}</span>
            </span>

            <span className="bg-muted text-foreground inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold">
              <Compass
                aria-hidden="true"
                className="size-3.5 text-purple-600 dark:text-violet-400"
              />
              {context.currentLevel} → {context.goalLevel}
            </span>
          </div>

          {context.isActive ? null : (
            <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              Em pausa
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="font-heading text-card-foreground text-xl leading-snug font-extrabold tracking-tight sm:text-2xl">
            {context.title}
          </h3>
          {context.description ? (
            <p className="text-muted-foreground text-sm leading-relaxed">
              {context.description}
            </p>
          ) : null}
        </div>

        {interests.length > 0 ? (
          <div className="space-y-2">
            <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
              Temas de prática
            </p>
            <ul aria-label="Interesses" className="flex flex-wrap gap-1.5">
              {interests.map((interest) => (
                <li
                  className="rounded-full border border-purple-500/15 bg-purple-500/6 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-purple-500/35 hover:bg-purple-500/12 dark:border-violet-400/15 dark:bg-violet-500/10 dark:text-zinc-200"
                  key={interest}
                >
                  #{interest}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          {context.isActive ? (
            <>
              <Button
                className="h-11 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 font-semibold text-white shadow-sm shadow-purple-600/20 hover:from-purple-700 hover:to-violet-700 sm:w-auto"
                nativeButton={false}
                render={<Link href="/central-de-aprendizado" />}
              >
                <Sparkles aria-hidden="true" className="size-4" />
                Iniciar sessão de prática
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>

              <Link
                className="text-xs font-semibold text-purple-700 transition hover:text-purple-800 hover:underline dark:text-violet-300 dark:hover:text-violet-200"
                href="/central-de-chunks"
              >
                Ver as minhas expressões →
              </Link>
            </>
          ) : (
            <p className="text-muted-foreground text-sm">
              Ative esta trilha em{' '}
              <Link
                className="font-semibold text-purple-700 underline-offset-4 hover:underline dark:text-violet-300"
                href="/contextos"
              >
                Minhas trilhas
              </Link>{' '}
              para abrir as sessões diárias.
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
