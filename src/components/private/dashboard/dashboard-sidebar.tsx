import {
  Briefcase,
  CalendarCheck,
  Clock,
  Lightbulb,
  Volume2,
} from 'lucide-react'
import FormatText from '@/lib/format-text'
import type { UserContext } from '@/types/user-context'
import Detail from './detail'

interface DashboardSidebarProps {
  selectedContext?: UserContext
}

export default function DashboardSidebar({
  selectedContext,
}: DashboardSidebarProps) {
  const accent = selectedContext?.language.accent
  const goal = selectedContext?.dailyGoalChunks ?? 0

  return (
    <aside aria-label="Detalhes do contexto" className="w-full space-y-5">
      <section className="border-border/90 bg-card w-full space-y-5 rounded-3xl border p-5 shadow-xs sm:p-6 dark:border-zinc-800/90">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-card-foreground text-base font-bold">
            Ficha do contexto
          </h2>
          {selectedContext ? (
            <span className="rounded-full bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 dark:bg-violet-500/15 dark:text-violet-300">
              {selectedContext.language.code}
            </span>
          ) : null}
        </div>

        {selectedContext ? (
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <Detail icon={Briefcase} label="Área profissional">
              <FormatText text={selectedContext.professionArea} />
            </Detail>

            <Detail icon={Volume2} label="Sotaque">
              {accent ? (
                <>
                  {accent.flag} {accent.name}
                  {accent.description ? (
                    <span className="text-muted-foreground mt-0.5 block text-xs font-normal">
                      {accent.description}
                    </span>
                  ) : null}
                </>
              ) : (
                'Não definido'
              )}
            </Detail>

            <Detail icon={CalendarCheck} label="Meta diária">
              {selectedContext.isActive
                ? `${goal} ${goal === 1 ? 'bloco de frase' : 'blocos de frases'} por dia`
                : 'Em incubação'}
            </Detail>

            <Detail icon={Clock} label="Criado em">
              <time dateTime={selectedContext.createdAt}>
                {selectedContext.createdAt
                  ? selectedContext.createdAt
                  : 'Data não disponível'}
              </time>
            </Detail>
          </dl>
        ) : (
          <p className="text-muted-foreground text-sm">
            Selecione um contexto no cabeçalho para ver a ficha completa.
          </p>
        )}
      </section>

      <div className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-linear-to-br from-purple-500/10 via-violet-500/5 to-transparent p-4 dark:border-violet-400/20 dark:from-purple-500/15 dark:via-violet-500/5">
        <div className="flex items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white shadow-2xs">
            <Lightbulb aria-hidden="true" className="size-4" />
          </span>
          <div className="space-y-1">
            <p className="text-foreground text-xs font-bold">
              Dica de retenção ativa
            </p>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Pratique com frases ligadas à sua rotina real. Reutilizar o mesmo
              bloco de frase em situações diferentes acelera a memória de longo
              prazo.
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
