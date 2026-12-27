import { MessageSquareQuote } from 'lucide-react'
import ProductionSentenceCard from './production-sentence-card'
import type { ProductionSentence } from './types'

interface ChunkProductionProps {
  sentences: ProductionSentence[] | null
}

export default function ChunkProduction({ sentences }: ChunkProductionProps) {
  const items = sentences ?? []
  const count = items.length
  const separator = items.length >= 3
  const separatorSimples = items.length > 0

  return (
    <section aria-labelledby="production-title" className="space-y-5 px-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <MessageSquareQuote aria-hidden="true" className="size-4" />
          </div>
          <h2
            className="font-heading text-card-foreground text-lg font-bold tracking-tight sm:text-xl"
            id="production-title"
          >
            Frases criadas
          </h2>
        </div>

        <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-bold text-purple-800 tabular-nums dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
          {count} {count === 1 ? 'frase' : 'frases'}
        </span>
      </div>

      {count === 0 ? (
        <div className="border-border/90 bg-card rounded-3xl border border-dashed px-5 py-10 text-center dark:border-zinc-800">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Você ainda não criou frases com esta expressão. Pratique para ver o
            histórico aqui.
          </p>
        </div>
      ) : (
        <ul className="space-y-3.5">
          {items.map((item) => (
            <ProductionSentenceCard
              item={item}
              key={item.id}
              separator={separator}
              separatorSimples={separatorSimples}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
