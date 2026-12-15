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

  const exampleSentenceText = Array.isArray(state.exampleSentence)
    ? state.exampleSentence.join('\n')
    : state.exampleSentence

  const handleMeaningChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setField(
      'meaning',
      Array.isArray(chunk.meaning) ? e.target.value.split('\n') : e.target.value
    )
  }

  const handleExampleSentenceChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setField('exampleSentence', e.target.value)
  }

  return (
    <section className="grid gap-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 sm:grid-cols-2 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      <div className="space-y-1.5">
        <Label htmlFor={fieldId('meaning')}>
          {Array.isArray(chunk.meaning)
            ? 'Significado (um por linha)'
            : 'Significado'}
        </Label>
        <Textarea
          className={`${fieldControlClass} min-h-24`}
          id={fieldId('meaning')}
          onChange={handleMeaningChange}
          value={meaningText}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={fieldId('example')}>Frase de exemplo</Label>
        <Textarea
          className={`${fieldControlClass} min-h-24`}
          id={fieldId('example')}
          onChange={handleExampleSentenceChange}
          value={exampleSentenceText}
        />
      </div>
    </section>
  )
}
