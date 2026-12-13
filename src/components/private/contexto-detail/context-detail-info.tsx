import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import FormatText from '@/lib/format-text'
import type { Accent } from '@/lib/types'
import type { UserContext } from '@/types/user-context'

function Detail({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="border-border/60 space-y-1 border-b pb-3.5 last:border-b-0 last:pb-0">
      <dt className="text-muted-foreground text-[11px] font-bold tracking-wider uppercase">
        {label}
      </dt>
      <dd className="text-card-foreground text-sm font-medium">{children}</dd>
    </div>
  )
}

interface ContextDetailInfoProps {
  accent: Accent
  context: UserContext
}

export default function ContextDetailInfo({
  accent,
  context,
}: ContextDetailInfoProps) {
  const interests = context.interests ?? []

  return (
    <section
      aria-labelledby="context-info-title"
      className="border-border/90 bg-card space-y-4 rounded-3xl border p-5 shadow-xs sm:p-6 dark:border-zinc-800/90"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
          <Info aria-hidden="true" className="size-4" />
        </div>
        <h2
          className="font-heading text-card-foreground text-base font-bold tracking-tight"
          id="context-info-title"
        >
          Detalhes
        </h2>
      </div>

      <dl className="space-y-3.5">
        <Detail label="Área de atuação">
          <FormatText text={context.professionArea} />
        </Detail>

        <Detail label="Sotaque">
          {accent ? (
            <div>
              <p className="font-semibold">
                <span aria-hidden="true">{accent.flag}</span> {accent.name}
              </p>
              {accent.description ? (
                <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                  {accent.description}
                </p>
              ) : null}
            </div>
          ) : (
            <span className="text-muted-foreground">Não definido</span>
          )}
        </Detail>

        <Detail label="Interesses">
          {interests.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {interests.map((interest) => (
                <li
                  className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-800 dark:border-violet-400/20 dark:bg-violet-500/15 dark:text-violet-200"
                  key={interest}
                >
                  {interest}
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-muted-foreground">
              Nenhum interesse cadastrado
            </span>
          )}
        </Detail>

        <Detail label="Criado em">
          <time dateTime={context.createdAt}>{context.createdAt}</time>
        </Detail>

        {context.updatedAt ? (
          <Detail label="Atualizado em">
            <time dateTime={context.updatedAt}>{context.updatedAt}</time>
          </Detail>
        ) : null}
      </dl>
    </section>
  )
}
