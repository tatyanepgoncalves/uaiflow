import { FlaskConical, Layers3 } from 'lucide-react'
import type { UserContext } from '@/types/user-context'

export default function ContextDetails({ context }: { context: UserContext }) {
  if (!context.isActive) {
    return (
      <div className="mt-4 rounded-xl border border-primary/15 bg-primary/5 p-3">
        <p className="flex items-start gap-2 font-medium text-sm">
          <FlaskConical
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-primary"
          />
          <span>
            Contexto incubado
            <span className="mt-1 block font-normal text-muted-foreground">
              Ative o contexto quando estiver pronto para incluí-lo na sua
              rotina de aprendizagem.
            </span>
          </span>
        </p>
      </div>
    )
  }

  return (
    <div className="mt-4 rounded-xl border border-border bg-muted/30 p-3 dark:border-white/10">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-muted-foreground">Nível atual</span>
        <span className="font-semibold">{context.currentLevel}</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted-foreground">Objetivo</span>
        <span className="font-semibold text-primary">{context.goalLevel}</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-border border-t pt-2 text-sm dark:border-white/10">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Layers3 aria-hidden="true" className="size-4" />
          Chunks no idioma
        </span>
        <span className="font-semibold">
          {context.language.totalChunks.toLocaleString('pt-BR')}
        </span>
      </div>
      <p className="mt-1 text-muted-foreground text-xs">
        Meta diária: {context.dailyGoalChunks}{' '}
        {context.dailyGoalChunks === 1 ? 'chunk' : 'chunks'}
      </p>
    </div>
  )
}
