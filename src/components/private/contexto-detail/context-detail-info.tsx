import type { ReactNode } from 'react'
import FormatText from '@/lib/format-text'
import type { Accent } from '@/lib/types'
import type { UserContext } from '@/types/user-context'

function Detail({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="space-y-0.5">
      <dt className="text-text-tertiary text-xs">{label}</dt>
      <dd className="text-heading-primary text-sm">{children}</dd>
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
      className="bg-card space-y-4 rounded-2xl p-5 md:p-6"
    >
      <h2
        className="text-heading-primary font-semibold"
        id="context-info-title"
      >
        Detalhes
      </h2>

      <dl className="space-y-4">
        <Detail label="Área de atuação">
          <FormatText text={context.professionArea} />
        </Detail>

        <Detail label="Sotaque">
          {accent ? (
            <>
              <span aria-hidden="true">{accent.flag}</span> {accent.name}
              {accent.description ? (
                <span className="text-description-primary mt-0.5 block text-xs">
                  {accent.description}
                </span>
              ) : null}
            </>
          ) : (
            'Não definido'
          )}
        </Detail>

        <Detail label="Interesses">
          {interests.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {interests.map((interest) => (
                <li
                  className="bg-surface-container-low text-description-primary rounded-full px-3 py-1 text-xs"
                  key={interest}
                >
                  {interest}
                </li>
              ))}
            </ul>
          ) : (
            'Nenhum interesse cadastrado'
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
