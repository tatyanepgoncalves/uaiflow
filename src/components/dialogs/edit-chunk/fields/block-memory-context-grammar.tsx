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

  const handleAssociativePhoneticMethodChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setField('associativePhoneticMethod', e.target.value)
  }

  const handleUsageContextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setField('usageContext', e.target.value)
  }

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

  const handleVisualSpatialAnchorChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setField('visuospatialAnchor', e.target.value)
  }

  return (
    <section className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={fieldId('phonetic')}>
            Método fonético associativo
          </Label>
          <Input
            className={fieldControlClass}
            id={fieldId('phonetic')}
            onChange={handleAssociativePhoneticMethodChange}
            value={state.associativePhoneticMethod}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={fieldId('usage')}>Contexto de uso</Label>
          <Input
            className={fieldControlClass}
            id={fieldId('usage')}
            onChange={handleUsageContextChange}
            value={state.usageContext ?? ''}
          />
        </div>
      </div>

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

      <div className="space-y-1.5">
        <Label htmlFor={fieldId('anchor')}>Âncora visuoespacial</Label>
        <Textarea
          className={fieldControlClass}
          id={fieldId('anchor')}
          onChange={handleVisualSpatialAnchorChange}
          value={state.visuospatialAnchor ?? ''}
        />
      </div>
    </section>
  )
}
