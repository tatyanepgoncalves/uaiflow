import { BrainCircuit, Zap } from 'lucide-react'
import Link from 'next/link'
import type { NeuroInsight } from '@/lib/context-detail/types'
import { Pill, Surface } from './primitives'

export function NeuroscienceCard({ insight }: { insight: NeuroInsight }) {
  return (
    <Surface
      aria-labelledby="insight-title"
      as="aside"
      className="from-primary/10 via-card to-card flex min-w-0 flex-col gap-4 bg-linear-to-br p-5 sm:p-6"
    >
      <header className="flex items-center justify-between gap-2">
        <p className="text-primary flex items-center gap-2 text-sm font-semibold">
          <BrainCircuit aria-hidden="true" className="size-5" />
          {insight.label}
        </p>
        <Pill tone="success">Status: Ativo</Pill>
      </header>

      <div className="space-y-2">
        <h2 className="font-heading text-xl font-bold" id="insight-title">
          {insight.title}
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {insight.body}
        </p>
      </div>

      <p className="border-border bg-muted/50 flex items-center gap-3 rounded-xl border p-4">
        <Zap aria-hidden="true" className="text-primary size-5 shrink-0" />
        <span className="min-w-0">
          <strong className="font-heading block text-xl font-bold">
            {insight.stat.value}
          </strong>
          <span className="text-muted-foreground text-sm">
            {insight.stat.label}
          </span>
        </span>
      </p>

      <footer className="border-border text-muted-foreground mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="font-mono">{insight.reference}</span>
        <Link
          className="text-primary font-medium hover:underline"
          href={insight.referenceHref}
        >
          Ver bases teóricas →
        </Link>
      </footer>
    </Surface>
  )
}
