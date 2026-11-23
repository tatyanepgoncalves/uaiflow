import { CheckCircle2, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Sentences } from '@/types/sentences'
import { scoreTone, sectionLabel } from '@/utils/score'
import LoadingCorrection from './loading-correction'

interface SentenceCorrectionProps {
  correction: Sentences | null
  isLoadingCorrection: boolean
  /** Volta ao formulário do mesmo chunk para tentar outra frase. */
  onRetry: () => void
}

export default function SentenceCorrection({
  isLoadingCorrection,
  correction,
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
              <div className="bg-success/10 text-success flex size-10 shrink-0 items-center justify-center rounded-xl">
                <CheckCircle2 aria-hidden className="size-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-heading-primary text-base font-bold">
                  Avaliação concluída
                </h3>
                <p className="text-muted-foreground line-clamp-2 text-xs">
                  Sua frase: &ldquo;{correction.userInput}&rdquo;
                </p>
              </div>
            </div>

            {hasScore ? (
              <div
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1 text-sm font-bold',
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
                <p className="text-description text-base leading-relaxed">
                  {correction.aiFeedback}
                </p>
              </div>
            ) : null}

            {correction.nativeSuggestion ? (
              <div className="space-y-1">
                <h4 className={sectionLabel}>Como um nativo diria</h4>
                <p className="border-primary bg-accent text-heading-primary rounded-md border-l-2 p-4 text-base font-medium italic">
                  &ldquo;{correction.nativeSuggestion}&rdquo;
                </p>
              </div>
            ) : null}

            {correction.grammarTag ? (
              <div className="flex items-center gap-2">
                <span className={sectionLabel}>Ponto gramatical:</span>
                <span className="bg-muted text-primary rounded-md px-2 py-0.5 font-mono text-xs">
                  {correction.grammarTag}
                </span>
              </div>
            ) : null}
          </div>

          <div className="border-border flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
            <Button
              className="h-11 rounded-full"
              onClick={onRetry}
              type="button"
              variant="outline"
            >
              <RotateCcw className="mr-2 size-4" />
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
