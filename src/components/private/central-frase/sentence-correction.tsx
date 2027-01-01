import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react'
import { useCallback } from 'react'
import LoadingPage from '@/components/estado/loading-page'
import { Button } from '@/components/ui/button'
import type { SrsRating } from '@/helpers/src-preview'
import useRateSentence from '@/hooks/sentences/use-rate-sentence'
import { cn } from '@/lib/utils'
import type { Sentences } from '@/types/sentences'
import { SrsRatingButtons } from './srs-rating-buttons'

const sectionLabel =
  'text-text-tertiary text-xs font-semibold tracking-wide uppercase'

function scoreTone(score: number) {
  if (score >= 8) {
    return 'bg-success/15 text-success-foreground dark:text-success'
  }
  if (score >= 5) {
    return 'bg-warning/15 text-warning-foreground dark:text-warning'
  }
  return 'bg-destructive/10 text-destructive'
}

function formatTag(tag: string) {
  return tag.replaceAll('_', ' ').toLowerCase()
}

interface SentenceCorrectionProps {
  correction: Sentences | null
  isLoadingCorrection: boolean
  /** Volta ao formulário do mesmo chunk para tentar outra frase. */
  onRetry: () => void
}

export default function SentenceCorrection({
  correction,
  isLoadingCorrection,
  onRetry,
}: SentenceCorrectionProps) {
  const sentenceId = correction?.sentenceId || correction?.id || ''
  const { mutation } = useRateSentence({ sentenceId })
  const hasScore =
    correction?.aiScore !== undefined && correction.aiScore !== null

  const handleRating = useCallback(
    (rating: SrsRating) => mutation.mutate({ rating }),
    [mutation]
  )

  return (
    <section
      aria-live="polite"
      className="w-full max-w-3xl"

      // className="border-border/90 bg-card  rounded-3xl border p-5 shadow-xs sm:p-7 dark:border-zinc-800/90"
    >
      {!isLoadingCorrection && correction ? (
        <div className="space-y-6">
          <div className="border-border/80 flex flex-wrap items-start justify-between gap-3 border-b pb-5">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
                <CheckCircle2 aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
                  Avaliação concluída
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                  Sua frase: “{correction.userInput}”
                </p>
              </div>
            </div>

            {hasScore ? (
              <span
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1 text-sm font-extrabold tabular-nums',
                  scoreTone(Number(correction.aiScore))
                )}
              >
                {correction.aiScore}/10
              </span>
            ) : null}
          </div>

          <div className="space-y-5">
            {correction.aiFeedback ? (
              <div className="space-y-1.5">
                <h4 className={sectionLabel}>Feedback da IA</h4>
                <p className="text-foreground/90 text-sm leading-relaxed sm:text-base">
                  {correction.aiFeedback}
                </p>
              </div>
            ) : null}

            {correction.nativeSuggestion ? (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-purple-700 dark:text-violet-300">
                  <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
                  <h4 className="text-[11px] font-bold tracking-wider uppercase">
                    Como um nativo diria
                  </h4>
                </div>
                <p
                  className="text-sm font-medium text-purple-950 italic sm:text-base dark:text-violet-100"
                  // className="rounded-2xl border border-purple-500/25 bg-purple-500/10 p-4  dark:border-violet-400/25 dark:bg-violet-500/15"
                >
                  “{correction.nativeSuggestion}”
                </p>
              </div>
            ) : null}

            {correction.grammarTag ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className={sectionLabel}>Ponto gramatical</span>
                <span className="border-border/80 bg-muted/70 text-foreground rounded-full border px-3 py-0.5 text-xs font-semibold capitalize">
                  {formatTag(correction.grammarTag)}
                </span>
              </div>
            ) : null}

            <div className="border-border/80 space-y-3 border-t pt-5">
              <h4 className={sectionLabel}>Como foi sua lembrança?</h4>
              <SrsRatingButtons
                disabled={mutation.isPending || mutation.isSuccess}
                onRate={handleRating}
                selectedRating={mutation.variables?.rating}
              />
            </div>
          </div>

          <div className="border-border/70 flex border-t pt-4 sm:justify-end">
            <Button
              className="border-border/90 h-10 w-full gap-2 rounded-xl px-4 text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10 sm:w-auto sm:text-sm"
              nativeButton={false}
              onClick={onRetry}
              type="button"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
              <span>Tentar outra frase</span>
            </Button>
          </div>
        </div>
      ) : (
        <LoadingPage text="Carregando frase da prática..." />
      )}
    </section>
  )
}
