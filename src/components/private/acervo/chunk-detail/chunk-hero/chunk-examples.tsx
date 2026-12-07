import { Plus } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import HighlightedSentence from '../../chunks/highlighted-sentence'

const fieldClass =
  'bg-surface-container border-transparent focus-visible:ring-2'

interface ContextExampleDraft {
  id: string
  text: string
}

interface ChunkExamplesProps {
  contextExamples: ContextExampleDraft[]
  exampleSentence: string
  isEditing: boolean
  isUpdating: boolean
  onAddContextExample: () => void
  onContextExampleChange: (index: number, example: string) => void
  onExampleSentenceChange: (exampleSentence: string) => void
  onRemoveContextExample: (index: number) => void
}

interface ContextExampleRowProps {
  example: ContextExampleDraft
  index: number
  isUpdating: boolean
  onChange: (index: number, example: string) => void
  onRemove: (index: number) => void
}

function ContextExampleEditor({
  example,
  index,
  isUpdating,
  onChange,
  onRemove,
}: ContextExampleRowProps) {
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(index, event.target.value)
  }

  function handleRemove() {
    onRemove(index)
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <Textarea
        aria-label={`Exemplo de contexto ${index + 1}`}
        className={`${fieldClass} text-base`}
        disabled={isUpdating}
        onChange={handleChange}
        value={example.text}
      />
      <Button
        aria-label={`Remover exemplo ${index + 1}`}
        className="text-destructive hover:bg-destructive/10 h-8 w-fit self-end rounded-full px-4"
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="ghost"
      >
        Remover
      </Button>
    </div>
  )
}

export default function ChunkExamples({
  contextExamples,
  exampleSentence,
  isEditing,
  isUpdating,
  onAddContextExample,
  onContextExampleChange,
  onExampleSentenceChange,
  onRemoveContextExample,
}: ChunkExamplesProps) {
  const hasContext = contextExamples.length > 0 || isEditing

  function handleExampleSentenceChange(
    event: ChangeEvent<HTMLTextAreaElement>
  ) {
    onExampleSentenceChange(event.target.value)
  }

  return (
    <section
      aria-label="Frases de exemplo"
      className={`grid gap-4 ${hasContext ? 'md:grid-cols-2' : ''}`}
    >
      <div className="bg-card space-y-2 rounded-2xl p-5">
        <h2 className="text-text-tertiary text-xs font-semibold tracking-wide uppercase">
          Exemplo principal
        </h2>
        {isEditing ? (
          <Textarea
            aria-label="Exemplo principal"
            className={`${fieldClass} text-lg`}
            disabled={isUpdating}
            onChange={handleExampleSentenceChange}
            required
            value={exampleSentence}
          />
        ) : (
          <HighlightedSentence
            className="font-heading text-md"
            sentence={exampleSentence}
          />
        )}
      </div>

      {hasContext ? (
        <div className="bg-card space-y-3 rounded-2xl p-5">
          <h2 className="text-text-tertiary text-xs font-semibold tracking-wide uppercase">
            Em outros contextos
          </h2>

          {contextExamples.length > 0 ? (
            <ul className="space-y-3">
              {contextExamples.map((example, index) => (
                <li key={example.id}>
                  {isEditing ? (
                    <ContextExampleEditor
                      example={example}
                      index={index}
                      isUpdating={isUpdating}
                      onChange={onContextExampleChange}
                      onRemove={onRemoveContextExample}
                    />
                  ) : (
                    <HighlightedSentence
                      className="text-md"
                      sentence={example.text}
                    />
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-description-primary text-sm">
              Nenhum exemplo de contexto ainda.
            </p>
          )}

          {isEditing ? (
            <Button
              className="bg-surface-container hover:bg-surface-container-high h-10 w-full rounded-full"
              disabled={isUpdating}
              onClick={onAddContextExample}
              type="button"
              variant="ghost"
            >
              <Plus aria-hidden="true" className="mr-1.5 size-4" />
              Adicionar exemplo
            </Button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
