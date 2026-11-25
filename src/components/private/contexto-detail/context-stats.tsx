import type { LucideIcon } from 'lucide-react'
import {
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  Gauge,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { TONE } from '@/lib/context-detail/tone'
import type { StatId, StatMetric } from '@/lib/context-detail/types'
import { cn } from '@/lib/utils'
import { Surface } from './primitives'

const STAT_VISUALS: Record<StatId, { hintIcon: LucideIcon; icon: LucideIcon }> =
  {
    cadence: { hintIcon: Sparkles, icon: Gauge },
    stability: { hintIcon: Clock, icon: Cpu },
    streak: { hintIcon: TrendingUp, icon: Flame },
    volume: { hintIcon: CheckCircle2, icon: Layers },
  }

function StatCard({ stat }: { stat: StatMetric }) {
  const { hintIcon: HintIcon, icon: Icon } = STAT_VISUALS[stat.id]
  const tone = TONE[stat.tone]

  return (
    <Surface as="article" className="min-w-0 space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
          {stat.label}
        </p>
        <span
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-lg',
            tone.soft
          )}
        >
          <Icon aria-hidden="true" className="size-4" />
        </span>
      </div>

      <p className="flex items-baseline gap-2">
        <span className="font-heading text-3xl font-bold">{stat.value}</span>
        {stat.suffix ? (
          <span className="text-muted-foreground text-sm">{stat.suffix}</span>
        ) : null}
      </p>

      <p
        className={cn(
          'flex items-center gap-1.5 text-xs',
          TONE[stat.hintTone].text
        )}
      >
        <HintIcon aria-hidden="true" className="size-3.5 shrink-0" />
        {stat.hint}
      </p>

      <div
        aria-label={stat.label}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={stat.progress}
        className="bg-muted h-1 overflow-hidden rounded-full"
        role="progressbar"
      >
        <div
          className={cn('h-full rounded-full', tone.bar)}
          style={{ width: `${stat.progress}%` }}
        />
      </div>
    </Surface>
  )
}

export function ContextStats({ stats }: { stats: StatMetric[] }) {
  return (
    <section aria-label="Indicadores do contexto">
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.id}>
            <StatCard stat={stat} />
          </li>
        ))}
      </ul>
    </section>
  )
}
