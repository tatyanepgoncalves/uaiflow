import { Plus, X } from 'lucide-react'
import type React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { EditChunkFormState } from '@/helpers/edit-chunk'

interface BlockExemplesContextProps {
  fieldControlClass: string
  fieldId: (name: string) => string

  form: {
    isContextExamplesFull: boolean
    maxContextExamples: number
    handleContextExampleKeyDown: (
      e: React.KeyboardEvent<HTMLInputElement>
    ) => void
    addContextExample: () => void
    removeContextExample: (index: number) => void
  }
  setField: (field: keyof EditChunkFormState, value: unknown) => void
  state: EditChunkFormState
}

export default function BlockExemplesContext({
  fieldControlClass,
  fieldId,
  setField,
  state,
  form,
}: BlockExemplesContextProps) {
  const handleContextExampleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setField('newContextExample', e.target.value)
  }

  const onRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const index = Number(e.currentTarget.dataset.index)
    form.removeContextExample(index)
  }

  return (
    <section className="space-y-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      <div className="flex items-center justify-between">
        <Label htmlFor={fieldId('context-example')}>Exemplos de contexto</Label>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {state.contextExamples.length}/{form.maxContextExamples} frases
        </span>
      </div>

      <div className="flex gap-2">
        <Input
          className={fieldControlClass}
          disabled={form.isContextExamplesFull}
          id={fieldId('context-example')}
          onChange={handleContextExampleChange}
          onKeyDown={form.handleContextExampleKeyDown}
          placeholder={
            form.isContextExamplesFull
              ? 'Limite de 3 exemplos atingido'
              : 'Ex.: [Can I take] a photo of this sunset?'
          }
        />
        <Button
          className="shrink-0 border-violet-500/40 text-violet-700 hover:bg-violet-500/10 dark:text-violet-300"
          disabled={
            form.isContextExamplesFull || !state.newContextExample.trim()
          }
          onClick={form.addContextExample}
          type="button"
          variant="outline"
        >
          <Plus className="size-4" />
          Adicionar
        </Button>
      </div>

      {state.contextExamples.length > 0 ? (
        <ul className="space-y-2 pt-1">
          {state.contextExamples.map((example, index) => (
            <li
              className="flex items-start justify-between gap-3 rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-2.5 text-sm text-zinc-800 dark:border-purple-500/25 dark:bg-purple-500/10 dark:text-zinc-100"
              key={example}
            >
              <span className="leading-relaxed">{example}</span>
              <button
                aria-label={`Remover exemplo ${index + 1}`}
                className="mt-0.5 shrink-0 cursor-pointer rounded-md p-1 text-zinc-400 transition hover:bg-purple-500/20 hover:text-purple-700 dark:hover:text-purple-200"
                data-index={index}
                onClick={onRemove}
                type="button"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed border-zinc-300/80 px-3 py-2.5 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Nenhum exemplo de contexto cadastrado ainda.
        </p>
      )}
    </section>
  )
}
