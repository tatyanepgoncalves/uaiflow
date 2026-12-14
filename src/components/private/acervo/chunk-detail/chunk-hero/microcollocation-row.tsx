import { Trash2 } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { MicroCollocationDraft } from '../hooks/create-chunk-draft'

type MicroCollocationField = keyof Omit<MicroCollocationDraft, 'id'>

export const fieldClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 rounded-xl text-xs sm:text-sm'

interface MicroCollocationRowProps {
  index: number
  isEditing: boolean
  isUpdating: boolean
  item: MicroCollocationDraft
  onChange: (index: number, field: MicroCollocationField, value: string) => void
  onRemove: (index: number) => void
}

export default function MicroCollocationRow({
  index,
  isEditing,
  isUpdating,
  item,
  onChange,
  onRemove,
}: MicroCollocationRowProps) {
  const handleField = useCallback(
    (field: MicroCollocationField) =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange(index, field, event.target.value)
      },
    [index, onChange]
  )

  const handleRemove = useCallback(() => {
    onRemove(index)
  }, [index, onRemove])

  if (!isEditing) {
    return (
      <dl className="border-border/70 bg-muted/35 space-y-1 rounded-2xl border p-3.5 text-sm dark:bg-zinc-900/45">
        <dt className="sr-only">Padrão</dt>
        <dd className="text-card-foreground font-bold">{item.pattern}</dd>
        <dt className="sr-only">Frequência</dt>
        <dd className="text-muted-foreground text-xs font-medium">
          {item.frequency}
        </dd>
        <dt className="sr-only">Exemplo</dt>
        <dd className="text-muted-foreground pt-1 leading-relaxed">
          {item.example}
        </dd>
        {item.category ? (
          <>
            <dt className="sr-only">Categoria</dt>
            <dd className="pt-1.5">
              <span className="inline-block rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
                {item.category}
              </span>
            </dd>
          </>
        ) : null}
      </dl>
    )
  }

  return (
    <div className="border-border/80 bg-muted/35 space-y-2.5 rounded-2xl border p-3.5 dark:bg-zinc-900/45">
      <Input
        aria-label={`Padrão da microcolocação ${index + 1}`}
        className={`${fieldClass} h-10`}
        disabled={isUpdating}
        onChange={handleField('pattern')}
        placeholder="Padrão lexical (ex: make a decision)"
        required
        value={item.pattern}
      />
      <Input
        aria-label={`Frequência da microcolocação ${index + 1}`}
        className={`${fieldClass} h-10`}
        disabled={isUpdating}
        onChange={handleField('frequency')}
        placeholder="Frequência / nível"
        required
        value={item.frequency}
      />
      <Textarea
        aria-label={`Exemplo da microcolocação ${index + 1}`}
        className={`${fieldClass} min-h-20 resize-none`}
        disabled={isUpdating}
        onChange={handleField('example')}
        placeholder="Exemplo prático"
        required
        value={item.example}
      />
      <Input
        aria-label={`Categoria da microcolocação ${index + 1}`}
        className={`${fieldClass} h-10`}
        disabled={isUpdating}
        onChange={handleField('category')}
        placeholder="Categoria (opcional)"
        value={item.category}
      />
      <Button
        className="text-destructive hover:bg-destructive/10 h-8 cursor-pointer gap-1.5 rounded-xl px-3 text-xs font-semibold"
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="ghost"
      >
        <Trash2 aria-hidden="true" className="size-3.5 shrink-0" />
        <span>Remover microcolocação</span>
      </Button>
    </div>
  )
}
