import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { EditChunkFormState } from '@/helpers/edit-chunk'

interface BlockMemoryContextGrammarProps {
  fieldControlClass: string
  fieldId: (name: string) => string
  setField: (field: keyof EditChunkFormState, value: unknown) => void
  state: EditChunkFormState
}

export default function BlockMemoryContextGrammar({
  fieldControlClass,
  fieldId,
  setField,
  state,
}: BlockMemoryContextGrammarProps) {
  const explanationText = Array.isArray(state.explanationContext)
    ? state.explanationContext.join('\n')
    : (state.explanationContext ?? '')

  const handleExplanationContextChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setField('explanationContext', e.target.value)
  }

  const handleGrammarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setField('grammarPattern', e.target.value)
  }

  const handleCommonMistakeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setField('commonMistake', e.target.value)
  }

  return (
    <section className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor={fieldId('explanation')}>Contexto da explicação</Label>
        <Textarea
          className={fieldControlClass}
          id={fieldId('explanation')}
          onChange={handleExplanationContextChange}
          value={explanationText}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={fieldId('grammar')}>Padrão gramatical</Label>
          <Input
            className={fieldControlClass}
            id={fieldId('grammar')}
            onChange={handleGrammarChange}
            value={state.grammarPattern ?? ''}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={fieldId('mistake')}>Erro comum</Label>
          <Input
            className={fieldControlClass}
            id={fieldId('mistake')}
            onChange={handleCommonMistakeChange}
            value={state.commonMistake ?? ''}
          />
        </div>
      </div>
    </section>
  )
}
