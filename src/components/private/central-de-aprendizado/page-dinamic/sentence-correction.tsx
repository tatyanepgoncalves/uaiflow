import { CheckCircle2, RotateCcw } from 'lucide-react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import type { SrsRating } from '@/helpers/src-preview'
import useRateSentence from '@/hooks/sentences/use-rate-sentence'
import { cn } from '@/lib/utils'
import type { Sentences } from '@/types/sentences'
import LoadingCorrection from './loading-correction'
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
    correction?.aiScore !== undefined && correction?.aiScore !== null

  const handleRating = useCallback(
    (rating: SrsRating) => mutation.mutate({ rating }),
    [mutation]
  )

  return (
    <section aria-live="polite" className="m w-full max-w-3xl space-y-4">
      {!isLoadingCorrection && correction ? (
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="bg-success/10 text-success flex size-10 shrink-0 items-center justify-center rounded-xl">
                <CheckCircle2 aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-heading-primary text-base font-bold">
                  Avaliação concluída
                </h3>
                <p className="text-description-primary line-clamp-2 text-xs">
                  Sua frase: “{correction.userInput}”
                </p>
              </div>
            </div>

            {hasScore ? (
              <span
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1 text-sm font-bold tabular-nums',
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
                <p className="text-description-primary text-base leading-relaxed">
                  {correction.aiFeedback}
                </p>
              </div>
            ) : null}

            {correction.nativeSuggestion ? (
              <div className="space-y-1.5">
                <h4 className={sectionLabel}>Como um nativo diria</h4>
                <p className="bg-primary-100 text-heading-primary dark:bg-secondary-600/30 rounded-xl p-4 text-base font-medium italic">
                  “{correction.nativeSuggestion}”
                </p>
              </div>
            ) : null}

            {correction.grammarTag ? (
              <div className="flex items-center gap-2">
                <span className={sectionLabel}>Ponto gramatical</span>
                <span className="bg-surface-container text-heading-primary rounded-full px-3 py-0.5 text-xs font-medium capitalize">
                  {formatTag(correction.grammarTag)}
                </span>
              </div>
            ) : null}

            <div className="space-y-3">
              <h4 className={sectionLabel}>Como foi sua lembrança?</h4>
              <SrsRatingButtons
                disabled={mutation.isPending || mutation.isSuccess}
                onRate={handleRating}
                selectedRating={mutation.variables?.rating}
              />
            </div>
          </div>

          <div className="flex sm:justify-end">
            <Button
              className="h-11 w-full rounded-full sm:w-auto"
              onClick={onRetry}
              type="button"
              variant="ghost"
            >
              <RotateCcw aria-hidden="true" className="mr-2 size-4" />
              Tentar outra frase
            </Button>
          </div>
        </div>
      ) : (
        <LoadingCorrection />
      )}
    </section>
  )
}
