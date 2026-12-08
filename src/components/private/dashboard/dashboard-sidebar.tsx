import { Lightbulb } from 'lucide-react'
import type { ReactNode } from 'react'
import FormatText from '@/lib/format-text'
import type { UserContext } from '@/types/user-context'

interface DashboardSidebarProps {
  selectedContext?: UserContext
}

function Detail({ label, children }: { children: ReactNode; label: string }) {
  return (
    <div className="space-y-0.5">
      <dt className="text-text-tertiary text-xs">{label}</dt>
      <dd className="text-heading-primary text-sm">{children}</dd>
    </div>
  )
}

export default function DashboardSidebar({
  selectedContext,
}: DashboardSidebarProps) {
  const accent = selectedContext?.language.accent
  const goal = selectedContext?.dailyGoalChunks ?? 0

  return (
    <aside aria-label="Detalhes do contexto" className="space-y-6">
      <section className="bg-card space-y-4 rounded-2xl p-5 md:p-6">
        <h2 className="text-heading-primary font-semibold">Detalhes</h2>

        {selectedContext ? (
          <dl className="space-y-4">
            <Detail label="Área profissional">
              <FormatText text={selectedContext.professionArea} />
            </Detail>

            <Detail label="Sotaque">
              {accent ? (
                <>
                  {accent.flag} {accent.name}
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

            <Detail label="Meta diária">
              {selectedContext.isActive
                ? `${goal} ${goal === 1 ? 'chunk' : 'chunks'} por dia`
                : 'Em incubação'}
            </Detail>

            <Detail label="Criado em">
              <time dateTime={selectedContext.createdAt}>
                {selectedContext.createdAt
                  ? selectedContext.createdAt
                  : 'Data não disponível'}
              </time>
            </Detail>
          </dl>
        ) : (
          <p className="text-description-primary text-sm">
            Selecione um contexto no cabeçalho para ver os detalhes.
          </p>
        )}
      </section>

      <p className="text-description-primary flex items-start gap-2 px-1 text-sm leading-relaxed">
        <Lightbulb
          aria-hidden="true"
          className="text-primary-700 dark:text-secondary-300 mt-0.5 size-4 shrink-0"
        />
        Pratique com frases ligadas à sua rotina. Voltar ao mesmo tema em
        situações diferentes constrói um vocabulário mais útil.
      </p>
    </aside>
  )
}
