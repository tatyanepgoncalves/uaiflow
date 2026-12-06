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

  // Ctrl/Cmd + Enter envia sem tirar as mãos do teclado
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
    <form className="space-y-4" onSubmit={handleFormSubmit}>
      <div className="space-y-1">
        <h2
          className="font-heading text-heading-primary text-lg font-bold"
          id="sentence-label"
        >
          Crie uma frase
        </h2>
        <p className="text-description-primary text-sm" id="sentence-hint">
          Use{' '}
          <strong className="text-heading-primary font-semibold">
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
        className="bg-surface-container min-h-28 w-full border-transparent p-4 text-base focus-visible:ring-2 sm:text-sm"
        disabled={isSubmitting}
        onKeyDown={handleKeyDown}
      />

      {error ? (
        <p
          className="text-destructive text-sm"
          id="sentence-error"
          role="alert"
        >
          {error.message}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-text-tertiary hidden text-xs sm:block">
          <kbd className="bg-surface-container rounded px-1.5 py-0.5 font-mono">
            Ctrl
          </kbd>{' '}
          +{' '}
          <kbd className="bg-surface-container rounded px-1.5 py-0.5 font-mono">
            Enter
          </kbd>{' '}
          para enviar
        </p>

        <Button
          className="text-primary-foreground h-11 w-full rounded-full bg-(image:--gradient-brand) px-6 hover:bg-(image:--gradient-brand-hover) disabled:opacity-50 sm:w-auto"
          disabled={isSubmitting || !userInput?.trim()}
          type="submit"
        >
          <Sparkles aria-hidden="true" className="mr-2 size-4" />
          {isSubmitting ? 'Avaliando com IA...' : 'Enviar para avaliação'}
        </Button>
      </div>
    </form>
  )
}
