import { CheckCircle2, ChevronRight, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Sentences } from '@/types/sentences'
import LoadingCorrection from './loading-correction'

interface SentenceCorrectionProps {
  correction: Sentences | null
  isLoadingCorrection: boolean
  /** Vai para o próximo chunk da fila. Omita quando não houver próximo. */
  onNext?: () => void
  /** Volta ao formulário do mesmo chunk para tentar outra frase. */
  onRetry: () => void
}

function scoreTone(score: number) {
  if (score >= 7) {
    return 'bg-success/10 text-success'
  }
  if (score >= 5) {
    return 'bg-primary/10 text-primary'
  }
  return 'bg-destructive/10 text-destructive'
}

const sectionLabel = 'font-semibold text-muted-foreground text-xs'

export default function SentenceCorrection({
  isLoadingCorrection,
  correction,
  onNext,
  onRetry,
}: SentenceCorrectionProps) {
  const hasScore =
    correction?.aiScore !== undefined && correction?.aiScore !== null

  return (
    <section aria-live="polite" className="w-full max-w-3xl space-y-4">
      {!isLoadingCorrection && correction ? (
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                <CheckCircle2 aria-hidden className="size-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold font-heading text-base text-heading-primary">
                  Avaliação concluída
                </h3>
                <p className="line-clamp-2 text-muted-foreground text-xs">
                  Sua frase: &ldquo;{correction.userInput}&rdquo;
                </p>
              </div>
            </div>

            {hasScore ? (
              <div
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1 font-bold text-sm',
                  scoreTone(Number(correction.aiScore))
                )}
              >
                {correction.aiScore}/10
              </div>
            ) : null}
          </div>

          <div className="space-y-4 text-sm">
            {correction.aiFeedback ? (
              <div className="space-y-1">
                <h4 className={sectionLabel}>Feedback da IA</h4>
                <p className="text-base text-description leading-relaxed">
                  {correction.aiFeedback}
                </p>
              </div>
            ) : null}

            {correction.nativeSuggestion ? (
              <div className="space-y-1">
                <h4 className={sectionLabel}>Como um nativo diria</h4>
                <p className="rounded-md border-primary border-l-2 bg-accent p-4 font-medium text-base text-heading-primary italic">
                  &ldquo;{correction.nativeSuggestion}&rdquo;
                </p>
              </div>
            ) : null}

            {correction.grammarTag ? (
              <div className="flex items-center gap-2">
                <span className={sectionLabel}>Ponto gramatical:</span>
                <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-primary text-xs">
                  {correction.grammarTag}
                </span>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col-reverse gap-2 border-border border-t pt-4 sm:flex-row sm:justify-end">
            <Button
              className="h-11 rounded-full"
              onClick={onRetry}
              type="button"
              variant="outline"
            >
              <RotateCcw className="mr-2 size-4" />
              Tentar outra frase
            </Button>

            {onNext ? (
              <Button
                className="h-11 rounded-full bg-linear-to-r from-primary to-primary-hover px-6 text-primary-foreground shadow-md hover:opacity-90"
                onClick={onNext}
                type="button"
              >
                Próximo chunk
                <ChevronRight className="ml-1 size-4" />
              </Button>
            ) : null}
          </div>
        </div>
      ) : (
        <LoadingCorrection />
      )}
    </section>
  )
}