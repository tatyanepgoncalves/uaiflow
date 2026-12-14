import { Plus, Trash2 } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import HighlightedSentence from '../../chunks/highlighted-sentence'

const fieldClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 resize-none rounded-xl'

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
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      onChange(index, event.target.value)
    },
    [index, onChange]
  )

  const handleRemove = useCallback(() => {
    onRemove(index)
  }, [index, onRemove])

  return (
    <div className="border-border/80 bg-muted/35 flex w-full flex-col gap-2 rounded-2xl border p-3 dark:bg-zinc-900/45">
      <Textarea
        aria-label={`Exemplo de contexto ${index + 1}`}
        className={`${fieldClass} min-h-20 text-xs sm:text-sm`}
        disabled={isUpdating}
        onChange={handleChange}
        value={example.text}
      />
      <Button
        aria-label={`Remover exemplo ${index + 1}`}
        className="text-destructive hover:bg-destructive/10 h-8 w-fit cursor-pointer gap-1.5 self-end rounded-xl px-3 text-xs font-semibold"
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="ghost"
      >
        <Trash2 aria-hidden="true" className="size-3.5 shrink-0" />
        <span>Remover</span>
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
      className={cn(
        'grid grid-cols-1 gap-4 sm:gap-5',
        hasContext ? 'md:grid-cols-2' : ''
      )}
    >
      <div className="border-border/90 bg-card space-y-3 rounded-3xl border p-5 shadow-2xs sm:p-6 dark:border-zinc-800/90">
        <h2 className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-violet-300">
          Exemplo principal
        </h2>
        {isEditing ? (
          <Textarea
            aria-label="Exemplo principal"
            className={`${fieldClass} min-h-24 text-sm sm:text-base`}
            disabled={isUpdating}
            onChange={handleExampleSentenceChange}
            required
            value={exampleSentence}
          />
        ) : (
          <HighlightedSentence
            className="font-heading text-card-foreground text-sm leading-relaxed sm:text-base"
            sentence={exampleSentence}
          />
        )}
      </div>

      {hasContext ? (
        <div className="border-border/90 bg-card space-y-3.5 rounded-3xl border p-5 shadow-2xs sm:p-6 dark:border-zinc-800/90">
          <h2 className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-violet-300">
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
                    <div className="border-border/70 bg-muted/35 rounded-2xl border p-3.5 dark:bg-zinc-900/45">
                      <HighlightedSentence
                        className="text-muted-foreground text-sm leading-relaxed"
                        sentence={example.text}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">
              Nenhum exemplo de contexto ainda.
            </p>
          )}

          {isEditing ? (
            <Button
              className="border-border/90 h-10 w-full cursor-pointer gap-1.5 rounded-xl text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10 sm:text-sm"
              disabled={isUpdating}
              onClick={onAddContextExample}
              type="button"
              variant="outline"
            >
              <Plus aria-hidden="true" className="size-4 shrink-0" />
              <span>Adicionar exemplo</span>
            </Button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
