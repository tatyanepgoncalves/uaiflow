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

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor={fieldId('meaning')}>
          {Array.isArray(chunk.meaning)
            ? 'Significado (um por linha)'
            : 'Significado'}
        </Label>
        <Textarea
          className={`${fieldControlClass} max-h-30 min-h-24 resize-none`}
          id={fieldId('meaning')}
          onChange={handleMeaningChange}
          value={meaningText}
        />
      </div>
    </section>
  )
}
