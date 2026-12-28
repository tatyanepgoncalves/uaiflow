import { cn } from 'cn'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { EditChunkFormState } from '@/helpers/edit-chunk'
import type { Chunks } from '@/types/chunks'

interface BlockMeaningExampleProps {
  chunk: Chunks
  fieldControlClass: string
  fieldId: (name: string) => string
  setField: (field: keyof EditChunkFormState, value: unknown) => void
  state: EditChunkFormState
}

export default function BlockMeaningExample({
  fieldControlClass,
  fieldId,
  setField,
  state,
  chunk,
}: BlockMeaningExampleProps) {
  const meaningText = Array.isArray(state.meaning)
    ? state.meaning.join('\n')
    : state.meaning

  const handleMeaningChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setField(
      'meaning',
      Array.isArray(chunk.meaning) ? e.target.value.split('\n') : e.target.value
    )
  }

  const explanationText = Array.isArray(state.explanationContext)
    ? state.explanationContext.join('\n')
    : (state.explanationContext ?? '')

  const handleExplanationContextChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setField('explanationContext', e.target.value)
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor={fieldId('meaning')}>
          {Array.isArray(chunk.meaning)
            ? 'Significado (um por linha)'
            : 'Significado'}
        </Label>
        <Textarea
          className={cn(fieldControlClass, 'max-h-30 min-h-24 resize-none')}
          id={fieldId('meaning')}
          onChange={handleMeaningChange}
          value={meaningText}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={fieldId('explanation')}>Contexto da explicação</Label>
        <Textarea
          className={cn(
            fieldControlClass,
            'min-h-24 resize-none mask-x-to-fuchsia-300'
          )}
          id={fieldId('explanation')}
          onChange={handleExplanationContextChange}
          value={explanationText}
        />
      </div>
    </section>
  )
}
