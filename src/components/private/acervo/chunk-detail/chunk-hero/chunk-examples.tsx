// chunk-examples.tsx

import { Plus } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import HighlightedSentence from '../../chunks/highlighted-sentence'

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
        className="font-heading text-lg text-zinc-950 tracking-[0.44px] md:text-xl dark:text-zinc-100"
        mark="dark:bg-[#3B2282]/60 bg-[#E6DEFF]/60 dark:text-zinc-50"
        sentence={example.text}
      />
    )
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <Textarea
        aria-label={`Exemplo de contexto ${index + 1}`}
        className="border-zinc-100 font-heading text-md md:text-lg dark:border-white/10 dark:bg-zinc-950"
        disabled={isUpdating}
        onChange={handleChange}
        value={example.text}
      />
      <Button
        aria-label={`Remover exemplo ${index + 1}`}
        className="h-8 w-fit self-end px-4"
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="destructive"
      >
        Remover
      </Button>
    </div>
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
    <section className="space-y-4 border-zinc-100 border-t pt-4 dark:border-white/5">
      <h2 className="font-semibold text-2xl text-zinc-950 dark:text-zinc-50">
        Frases de exemplos
      </h2>

      {/* Grid responsivo: 1 col (mobile), 2 col (md+) */}
      <div
        className={cn(
          'grid gap-6',
          contextExamples.length || isEditing ? 'md:grid-cols-2' : 'grid-cols-1'
        )}
      >
        {/* Exemplo Principal */}
        <div className="space-y-2.5 rounded-xl border border-zinc-100 bg-zinc-50 p-5 dark:border-white/5 dark:bg-zinc-950">
          <h3 className="font-bold text-xs text-zinc-600 dark:text-zinc-400">
            Exemplo principal
          </h3>
          {isEditing ? (
            <Textarea
              aria-label="Exemplo principal"
              className="border-zinc-200 bg-white font-heading text-xl text-zinc-950 md:text-2xl dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
              disabled={isUpdating}
              onChange={handleExampleSentenceChange}
              required
              value={exampleSentence}
            />
          ) : (
            <HighlightedSentence
              className="font-heading text-xl text-zinc-950 md:text-2xl dark:text-zinc-100"
              mark="dark:bg-[#3B2282]/60 bg-[#E6DEFF]/60 dark:text-zinc-50"
              sentence={exampleSentence}
            />
          )}
        </div>

        {/* Exemplos de Contexto */}
        {(contextExamples.length > 0 || isEditing) && (
          <div className="space-y-2.5">
            <h3 className="font-bold text-xs text-zinc-600 dark:text-zinc-400">
              Exemplos de contexto
            </h3>
            <ul className="space-y-2.5">
              {contextExamples.map((example, index) => (
                <li className="flex items-start gap-2.5" key={example.id}>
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
                className="h-10 w-full border-zinc-300 dark:border-white/10"
                disabled={isUpdating}
                onClick={onAddContextExample}
                type="button"
                variant="outline"
              >
                <Plus className="mr-1.5 size-4 shrink-0" />
                Adicionar exemplo
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
