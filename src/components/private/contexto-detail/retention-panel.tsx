import { ChartNoAxesColumn } from 'lucide-react'
import type { ContextDetail, MasteryStage } from '@/lib/context-detail/types'
import { cn } from '@/lib/utils'
import { Pill, Surface } from './primitives'
import { Sparkline } from './sparkline'

const STAGE_COLOR: Record<MasteryStage, string> = {
  ACQUISITION: 'bg-primary',
  CRYSTALLIZED: 'bg-success',
  REINFORCEMENT: 'bg-primary/40',
}

interface RetentionPanelProps {
  srs: ContextDetail['srs']
}

export function RetentionPanel({ srs }: RetentionPanelProps) {
  const total = srs.stages.reduce((sum, stage) => sum + stage.count, 0)
  const latest = srs.history.at(-1)
  const summary = srs.stages
    .map((stage) => `${stage.count} ${stage.label}`)
    .join(', ')

  return (
    <Surface
      aria-labelledby="retention-title"
      as="section"
      className="min-w-0 space-y-5 p-5 sm:p-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2
            className="font-heading flex items-center gap-2 text-xl font-bold"
            id="retention-title"
          >
            <ChartNoAxesColumn
              aria-hidden="true"
              className="text-primary size-5"
            />
            Curva de Retenção &amp; Distribuição SRS
          </h2>
          <p className="text-muted-foreground text-sm">
            Estado de fixação sináptica dos {total} chunks cadastrados
          </p>
        </div>
        <Pill className="font-mono text-[11px]" tone="primary">
          Fórmula E-Factor SM-2
        </Pill>
      </header>

      <div
        aria-label={`Distribuição dos chunks: ${summary}`}
        className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full"
        role="img"
      >
        {srs.stages.map((stage) => (
          <div
            className={STAGE_COLOR[stage.id]}
            key={stage.id}
            style={{ width: `${(stage.count / total) * 100}%` }}
          />
        ))}
      </div>

      <ul className="grid gap-2 sm:grid-cols-3">
        {srs.stages.map((stage) => (
          <li
            className="bg-muted/60 flex items-start gap-2.5 rounded-lg p-3 text-xs"
            key={stage.id}
          >
            <span
              aria-hidden="true"
              className={cn(
                'mt-1 size-2 shrink-0 rounded-full',
                STAGE_COLOR[stage.id]
              )}
            />
            <span className="min-w-0">
              <strong className="text-foreground block font-semibold">
                {stage.count} {stage.label}
              </strong>
              <span className="text-muted-foreground">{stage.description}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="space-y-2">
        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 text-xs">
          <p>
            Variação da retenção no último ciclo de sprints (
            {srs.history.length} dias)
          </p>
          {latest ? (
            <p className="text-success font-medium">
              Retenção atual: {latest}%
            </p>
          ) : null}
        </div>
        <Sparkline
          className="bg-muted/40 h-24 rounded-lg"
          label={`Retenção nos últimos ${srs.history.length} dias, chegando a ${latest}%`}
          values={srs.history}
        />
      </div>
    </Surface>
  )
}
