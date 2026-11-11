import { Sparkles } from 'lucide-react'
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
  return (
    <form
      className="space-y-4 rounded-3xl p-6 sm:p-8"
      onSubmit={handleFormSubmit}
    >
      <div>
        <h2 className="font-bold font-heading text-heading-primary text-lg">
          Crie uma frase
        </h2>
        <p className="text-muted-foreground text-sm">
          Use{' '}
          <strong className="text-heading-primary">
            “{chunkDetail.expression}”
          </strong>{' '}
          em uma frase natural e autoral.
        </p>
      </div>

      <Textarea
        {...form.register('userInput')}
        className="min-h-32 w-full bg-surface-container-lowest p-4 text-foreground text-sm focus-visible:ring-1 focus-visible:ring-ring"
      />
      {form.formState.errors.userInput ? (
        <p className="text-destructive text-sm" role="alert">
          {form.formState.errors.userInput.message}
        </p>
      ) : null}

      <div className="flex justify-end pt-2">
        <Button
          className="rounded-full bg-linear-to-r from-primary to-primary-hover px-6 text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-95"
          disabled={
            form.formState.isSubmitting || !form.watch('userInput')?.trim()
          }
          type="submit"
        >
          <Sparkles className="mr-2 size-4" />
          {form.formState.isSubmitting
            ? 'Avaliando com IA...'
            : 'Submeter frase para avaliação'}
        </Button>
      </div>
    </form>
  )
}
