import { CheckCircle2, RefreshCcw } from 'lucide-react'
import type { Sentences } from '@/types/sentences'

interface SentenceCorrectionProps {
  correction: Sentences | null
  isLoadingCorrection: boolean
}

export default function SentenceCorrection({
  isLoadingCorrection,
  correction,
}: SentenceCorrectionProps) {
  return (
    <section className="w-full max-w-3xl space-y-4">
      {isLoadingCorrection && !correction ? (
        <div className="flex items-center justify-center gap-2 py-6 text-description">
          <RefreshCcw className="size-4 animate-spin" />
          <span>Buscando detalhes da correção...</span>
        </div>
      ) : null}
      {!isLoadingCorrection && correction ? (
        <div className="rounded-md border border-input p-4 shadow-md sm:px-6 md:px-8">
          <div className="flex items-center justify-between border-border border-b pb-4 dark:border-border/20">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                <CheckCircle2 className="size-5 shrink-0" />
              </div>
              <div>
                <h3 className="font-bold font-heading text-base text-heading-primary">
                  Avaliação Concluída
                </h3>
                <p className="line-clamp-2 w-full max-w-80 text-muted-foreground text-xs">
                  Frase: &ldquo;{correction.userInput}&rdquo;
                </p>
              </div>
            </div>

            {correction.aiScore !== undefined &&
              correction.aiScore !== null && (
                <div className="w-fit rounded-full bg-success/10 px-3.5 py-1 font-bold text-success text-xs">
                  {correction.aiScore}/100
                </div>
              )}
          </div>

          <div className="space-y-3 text-sm">
            {correction.aiFeedback ? (
              <div className="space-y-1">
                <span className="font-semibold text-muted-foreground text-xs uppercase tracking-wider">
                  Feedback da IA
                </span>
                <p className="rounded-2xl text-description leading-relaxed">
                  {correction.aiFeedback}
                </p>
              </div>
            ) : null}

            {correction.nativeSuggestion ? (
              <div className="space-y-1">
                <span className="font-semibold text-xs text-zinc-800 uppercase tracking-wider dark:text-zinc-300">
                  Sugestão do Nativo
                </span>
                <p className="rounded-md bg-accent p-4 font-medium text-heading-primary italic">
                  &ldquo;{correction.nativeSuggestion}&rdquo;
                </p>
              </div>
            ) : null}

            {correction.grammarTag ? (
              <div className="flex items-center gap-2 pt-1">
                <span className="font-semibold text-muted-foreground text-xs">
                  Tag Gramatical:
                </span>
                <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-primary text-xs">
                  {correction.grammarTag}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  )
}
