import { Layers, MessageSquareQuote } from 'lucide-react'

interface AcervoStatsProps {
  totalChunks: number
  totalSentences: number
}

export default function AcervoStats({
  totalChunks,
  totalSentences,
}: AcervoStatsProps) {
  const items = [
    {
      icon: Layers,
      label: 'Blocos ativos',
      value: totalChunks,
    },
    {
      icon: MessageSquareQuote,
      label: 'Frases criadas',
      value: totalSentences,
    },
  ]

  return (
    <dl className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:gap-3.5">
      {items.map((item) => {
        const Icon = item.icon

        return (
          <div
            className="group border-border/90 bg-card/95 relative min-w-0 overflow-hidden rounded-2xl border px-4 py-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-500/35 sm:min-w-40 sm:px-5 sm:py-4 dark:border-zinc-800/90"
            key={item.label}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-purple-500/50 to-transparent opacity-70"
            />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 space-y-1">
                <dt className="text-muted-foreground truncate text-xs font-medium">
                  {item.label}
                </dt>
                <dd className="text-card-foreground truncate text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl">
                  {item.value.toLocaleString('pt-BR')}
                </dd>
              </div>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-700 transition-transform duration-200 group-hover:scale-105 dark:bg-violet-500/15 dark:text-violet-300">
                <Icon aria-hidden="true" className="size-4" />
              </span>
            </div>
          </div>
        )
      })}
    </dl>
  )
}
