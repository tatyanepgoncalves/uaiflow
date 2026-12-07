import { cn } from '@/lib/utils'

interface ProductionSentence {
  createdAt?: string
  feedback?: string | null
  grammarTag?: string | null
  id: string
  nativeSuggestion?: string | null
  score?: number | null
  sentence?: string
  status?: string | null
}

interface ChunkProductionProps {
  sentences: ProductionSentence[] | null
}

const STATUS_LABEL: Record<string, string> = {
  NATIVE_FLUENCY_APPROVED: 'Fluência nativa',
  APPROVED: 'Aprovada',
  NEEDS_REFINEMENT: 'Precisa refinar',
  GRAMMAR_CORRECTION: 'Correção gramatical',
  OFF_TARGET_CHUNK: 'Fora do chunk',
}

// Classes completas para o Tailwind detectar. A cor segue o significado.
const STATUS_TONE: Record<string, string> = {
  NATIVE_FLUENCY_APPROVED:
    'bg-success/15 text-success-foreground dark:text-success',
  APPROVED:
    'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100',
  NEEDS_REFINEMENT: 'bg-warning/15 text-warning-foreground dark:text-warning',
  GRAMMAR_CORRECTION:
    'bg-tertiary-100 text-tertiary-700 dark:bg-tertiary-950/40 dark:text-tertiary-400',
  OFF_TARGET_CHUNK: 'bg-destructive/10 text-destructive',
}

const FALLBACK_TONE = 'bg-surface-container text-description-primary'

function formatTag(tag: string) {
  return tag.replaceAll('_', ' ').toLowerCase()
}

export default function ChunkProduction({ sentences }: ChunkProductionProps) {
  const items = sentences ?? []
  const count = items.length

  return (
    <section aria-labelledby="production-title" className="space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          className="font-heading text-heading-primary text-xl font-bold"
          id="production-title"
        >
          Frases criadas
        </h2>
        <p className="text-description-primary text-sm tabular-nums">
          {count} {count === 1 ? 'frase' : 'frases'}
        </p>
      </div>

      {count === 0 ? (
        <p className="text-description-primary py-10 text-center text-sm">
          Você ainda não criou frases com esta expressão. Pratique para ver o
          histórico aqui.
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const hasScore = item.score !== undefined && item.score !== null

            return (
              <li className="bg-card space-y-3 rounded-2xl p-5" key={item.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.status ? (
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          STATUS_TONE[item.status] ?? FALLBACK_TONE
                        )}
                      >
                        {STATUS_LABEL[item.status] ?? item.status}
                      </span>
                    ) : null}
                    {hasScore ? (
                      <span className="bg-surface-container text-heading-primary rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                        {item.score}/10
                      </span>
                    ) : null}
                  </div>

                  {item.createdAt ? (
                    <span className="text-text-tertiary text-xs">
                      {item.createdAt}
                    </span>
                  ) : null}
                </div>

                <p className="text-heading-primary text-base leading-relaxed">
                  {item.sentence || 'Frase sem texto'}
                </p>

                {item.nativeSuggestion ? (
                  <div className="bg-primary-100 dark:bg-secondary-600/30 space-y-1 rounded-xl p-3">
                    <p className="text-text-tertiary text-xs font-semibold tracking-wide uppercase">
                      Como um nativo diria
                    </p>
                    <p className="text-heading-primary text-sm italic">
                      “{item.nativeSuggestion}”
                    </p>
                  </div>
                ) : null}

                {item.feedback ? (
                  <p className="text-description-primary text-sm leading-relaxed">
                    {item.feedback}
                  </p>
                ) : null}

                {item.grammarTag ? (
                  <p className="text-text-tertiary text-xs capitalize">
                    Ponto gramatical: {formatTag(item.grammarTag)}
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
