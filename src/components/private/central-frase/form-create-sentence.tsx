import { Sparkles } from 'lucide-react'
import { useCallback } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import type { Chunks } from '@/types/chunks'

interface FormCreateSentenceProps {
  chunkDetail: Chunks
  form: UseFormReturn<{ userInput: string }>
  handleFormSubmit: (event: React.FormEvent<HTMLFormElement>) => void
}

export default function FormCreateSentence({
  chunkDetail,
  form,
  handleFormSubmit,
}: FormCreateSentenceProps) {
  const { isSubmitting, errors } = form.formState
  const userInput = form.watch('userInput')
  const error = errors.userInput

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        event.currentTarget.form?.requestSubmit()
      }
    },
    []
  )

  return (
    <form
      className="border-border/90 bg-card w-full space-y-4 rounded-3xl border p-5 shadow-xs sm:p-7 dark:border-zinc-800/90"
      onSubmit={handleFormSubmit}
    >
      <div className="space-y-1">
        <h2
          className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg"
          id="sentence-label"
        >
          Crie uma frase
        </h2>
        <p
          className="text-muted-foreground text-xs sm:text-sm"
          id="sentence-hint"
        >
          Use{' '}
          <strong className="font-semibold text-purple-700 dark:text-violet-300">
            “{chunkDetail.expression}”
          </strong>{' '}
          em uma frase natural e autoral.
        </p>
      </div>

      <Textarea
        {...form.register('userInput')}
        aria-describedby={error ? 'sentence-error' : 'sentence-hint'}
        aria-invalid={error ? true : undefined}
        aria-labelledby="sentence-label"
        className="bg-background/80 border-border/80 min-h-30 w-full resize-y rounded-2xl p-4 text-sm leading-relaxed focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-base"
        disabled={isSubmitting}
        onKeyDown={handleKeyDown}
        placeholder="Escreva aqui a sua frase usando a expressão..."
      />

      {error ? (
        <p
          className="text-destructive text-xs font-medium"
          id="sentence-error"
          role="alert"
        >
          {error.message}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground hidden text-xs sm:block">
          <kbd className="border-border/90 bg-muted rounded-md border px-1.5 py-0.5 font-mono text-[11px]">
            Ctrl
          </kbd>{' '}
          +{' '}
          <kbd className="border-border/90 bg-muted rounded-md border px-1.5 py-0.5 font-mono text-[11px]">
            Enter
          </kbd>{' '}
          para enviar
        </p>

        <Button
          className="h-11 w-full gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-6 text-xs font-semibold text-white shadow-md shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] disabled:opacity-50 sm:w-auto sm:text-sm"
          disabled={isSubmitting || !userInput?.trim()}
          type="submit"
        >
          <Sparkles aria-hidden="true" className="size-4 shrink-0" />
          <span>
            {isSubmitting ? 'Avaliando com IA...' : 'Enviar para avaliação'}
          </span>
        </Button>
      </div>
    </form>
  )
}
