import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import HighlightedSentence from '../../chunks/highlighted-sentence'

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

interface ContextExampleDraft {
  id: string
  text: string
}

interface ContextExampleRowProps {
  example: ContextExampleDraft
  index: number
  isEditing: boolean
  isUpdating: boolean
  onChange: (index: number, example: string) => void
  onRemove: (index: number) => void
}

function ContextExampleRow({
  example,
  index,
  isEditing,
  isUpdating,
  onChange,
  onRemove,
}: ContextExampleRowProps) {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) =>
      onChange(index, event.target.value),
    [index, onChange]
  )
  const handleRemove = useCallback(() => onRemove(index), [index, onRemove])

  if (!isEditing) {
    return (
      <HighlightedSentence
        className="font-heading text-md tracking-[0.44px] md:text-lg"
        mark="dark:bg-[#3B2282]/40 bg-[#E6DEFF]/40 dark:text-[#E6DEFF]"
        sentence={example.text}
      />
    )
  }

  return (
    <>
      <Textarea
        aria-label={`Exemplo de contexto ${index + 1}`}
        className="font-heading text-md tracking-[0.44px] md:text-lg"
        disabled={isUpdating}
        onChange={handleChange}
        value={example.text}
      />
      <Button
        aria-label={`Remover exemplo ${index + 1}`}
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="destructive"
      >
        Remover
      </Button>
    </>
  )
}

export default function ChunkExamples({
  exampleSentence,
  contextExamples,
  isEditing,
  isUpdating,
  onAddContextExample,
  onContextExampleChange,
  onExampleSentenceChange,
  onRemoveContextExample,
}: ChunkExamplesProps) {
  function handleExampleSentenceChange(
    event: ChangeEvent<HTMLTextAreaElement>
  ) {
    onExampleSentenceChange(event.target.value)
  }

  return (
    <section className="space-y-2">
      <h2 className="font-semibold text-2xl">Frases de exemplos</h2>
      <div
        className={cn(
          'grid gap-4',
          contextExamples.length ? 'md:grid-cols-2' : 'grid-cols-1'
        )}
      >
        <div className="space-y-2">
          <h3 className="font-medium text-muted-foreground text-sm">
            Exemplo principal
          </h3>
          {isEditing ? (
            <Textarea
              aria-label="Exemplo principal"
              className="font-heading text-md tracking-[0.44px] md:text-lg"
              disabled={isUpdating}
              onChange={handleExampleSentenceChange}
              required
              value={exampleSentence}
            />
          ) : (
            <HighlightedSentence
              className="font-heading text-md tracking-[0.44px] md:text-lg"
              mark="dark:bg-[#3B2282]/40 bg-[#E6DEFF]/40 dark:text-[#E6DEFF]"
              sentence={exampleSentence}
            />
          )}
        </div>

        {(contextExamples.length > 0 || isEditing) && (
          <div className="space-y-2">
            <h3 className="font-medium text-muted-foreground text-sm">
              Exemplos de contexto
            </h3>
            <ul className="space-y-2">
              {contextExamples.map((example, index) => (
                <li className="flex items-start gap-2" key={example.id}>
                  <ContextExampleRow
                    example={example}
                    index={index}
                    isEditing={isEditing}
                    isUpdating={isUpdating}
                    onChange={onContextExampleChange}
                    onRemove={onRemoveContextExample}
                  />
                </li>
              ))}
            </ul>
            {isEditing ? (
              <Button
                disabled={isUpdating}
                onClick={onAddContextExample}
                type="button"
                variant="outline"
              >
                Adicionar exemplo
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
