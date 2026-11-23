import { FlaskConical, Layers3 } from 'lucide-react'
import type { UserContext } from '@/types/user-context'

export default function ContextDetails({ context }: { context: UserContext }) {
  if (!context.isActive) {
    return (
      <div className="border-primary/15 bg-primary/5 mt-4 rounded-xl border p-3">
        <p className="flex items-start gap-2 text-sm font-medium">
          <FlaskConical
            aria-hidden="true"
            className="text-primary mt-0.5 size-4 shrink-0"
          />
          <span>
            Contexto incubado
            <span className="text-muted-foreground mt-1 block font-normal">
              Ative o contexto quando estiver pronto para incluí-lo na sua
              rotina de aprendizagem.
            </span>
          </span>
        </p>
      </div>
    )
  }

  return (
    <div className="border-border bg-muted/30 mt-4 rounded-xl border p-3 dark:border-white/10">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-muted-foreground">Nível atual</span>
        <span className="font-semibold">{context.currentLevel}</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted-foreground">Objetivo</span>
        <span className="text-primary font-semibold">{context.goalLevel}</span>
      </div>
      <div className="border-border mt-3 flex items-center justify-between gap-3 border-t pt-2 text-sm dark:border-white/10">
        <span className="text-muted-foreground flex items-center gap-1.5">
          <Layers3 aria-hidden="true" className="size-4" />
          Chunks no idioma
        </span>
        <span className="font-semibold">
          {context.language.totalChunks.toLocaleString('pt-BR')}
        </span>
      </div>
      <p className="text-muted-foreground mt-1 text-xs">
        Meta diária: {context.dailyGoalChunks}{' '}
        {context.dailyGoalChunks === 1 ? 'chunk' : 'chunks'}
      </p>
    </div>
  )
}
