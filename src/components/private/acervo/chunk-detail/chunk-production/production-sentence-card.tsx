import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatTag } from '@/utils/format-tag'
import type { ProductionSentence } from './types'
import { FALLBACK_TONE, STATUS_LABEL, STATUS_TONE } from './types'

interface ProductionSentenceCardProps {
  item: ProductionSentence
  separator: boolean
  separatorSimples: boolean
}

export default function ProductionSentenceCard({
  item,
  separator,
  separatorSimples,
}: ProductionSentenceCardProps) {
  const hasScore = item.score !== undefined && item.score !== null

  return (
    <li
      className={cn(
        'border-border space-y-3.5 py-4',
        separator && 'border-y',
        separatorSimples && 'border-t'
      )}
      //  className="border-border/90 bg-card space-y-3.5 rounded-3xl border p-5 shadow-2xs transition-colors hover:border-purple-500/30 sm:p-6 dark:border-zinc-800/90"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {item.status ? (
            <span
              className={cn(
                'rounded-full px-3 py-0.5 text-xs font-semibold',
                STATUS_TONE[item.status] ?? FALLBACK_TONE
              )}
            >
              {STATUS_LABEL[item.status] ?? item.status}
            </span>
          ) : null}

          {hasScore ? (
            <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-xs font-bold text-purple-800 tabular-nums dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
              {item.score}/10
            </span>
          ) : null}
        </div>

        {item.createdAt ? (
          <span className="text-muted-foreground text-xs tabular-nums">
            {item.createdAt}
          </span>
        ) : null}
      </div>

      <p className="text-card-foreground text-sm leading-relaxed font-medium sm:text-base">
        {item.sentence || 'Frase sem texto'}
      </p>

      {item.nativeSuggestion ? (
        <div className="space-y-1.5 rounded-2xl border border-purple-500/25 bg-purple-500/10 p-3.5 sm:p-4 dark:border-violet-400/25 dark:bg-violet-500/15">
          <div className="flex items-center gap-1.5 text-purple-700 dark:text-violet-300">
            <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
            <p className="text-[11px] font-bold tracking-wider uppercase">
              Como um nativo diria
            </p>
          </div>
          <p className="text-sm leading-relaxed font-medium text-purple-950 italic sm:text-base dark:text-violet-100">
            “{item.nativeSuggestion}”
          </p>
        </div>
      ) : null}

      {item.feedback ? (
        <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
          {item.feedback}
        </p>
      ) : null}

      {item.grammarTag ? (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <span className="text-muted-foreground text-[11px] font-bold tracking-wider uppercase">
            Ponto gramatical
          </span>
          <span className="border-border/80 bg-muted/60 text-foreground rounded-full border px-3 py-0.5 text-xs font-semibold capitalize">
            {formatTag(item.grammarTag)}
          </span>
        </div>
      ) : null}
    </li>
  )
}
