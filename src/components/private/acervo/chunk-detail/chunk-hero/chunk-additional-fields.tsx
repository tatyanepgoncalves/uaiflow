import { Plus, Trash2 } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { MicroCollocationDraft } from '../hooks/create-chunk-draft'

type MicroCollocationField = keyof Omit<MicroCollocationDraft, 'id'>

const fieldClass =
  'bg-surface-container border-transparent focus-visible:ring-2'

interface ChunkAdditionalFieldsProps {
  isEditing: boolean
  isUpdating: boolean
  microCollocations: MicroCollocationDraft[]
  onAddMicroCollocation: () => void
  onMicroCollocationChange: (
    index: number,
    field: MicroCollocationField,
    value: string
  ) => void
  onRemoveMicroCollocation: (index: number) => void
  onVisuospatialAnchorChange: (value: string) => void
  visuospatialAnchor: string
}

interface MicroCollocationRowProps {
  index: number
  isEditing: boolean
  isUpdating: boolean
  item: MicroCollocationDraft
  onChange: (index: number, field: MicroCollocationField, value: string) => void
  onRemove: (index: number) => void
}

function MicroCollocationRow({
  index,
  isEditing,
  isUpdating,
  item,
  onChange,
  onRemove,
}: MicroCollocationRowProps) {
  function handleField(field: MicroCollocationField) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(index, field, event.target.value)
  }

  function handleRemove() {
    onRemove(index)
  }

  if (!isEditing) {
    return (
      <dl className="text-sm">
        <dt className="sr-only">Padrão</dt>
        <dd className="text-heading-primary font-semibold">{item.pattern}</dd>
        <dt className="sr-only">Frequência</dt>
        <dd className="text-text-tertiary text-xs">{item.frequency}</dd>
        <dt className="sr-only">Exemplo</dt>
        <dd className="text-description-primary mt-1">{item.example}</dd>
        {item.category ? (
          <>
            <dt className="sr-only">Categoria</dt>
            <dd className="bg-surface-container text-description-primary mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs">
              {item.category}
            </dd>
          </>
        ) : null}
      </dl>
    )
  }

  return (
    <div className="space-y-2.5">
      <Input
        aria-label={`Padrão da microcolocação ${index + 1}`}
        className={fieldClass}
        disabled={isUpdating}
        onChange={handleField('pattern')}
        placeholder="Padrão lexical (ex: make a decision)"
        required
        value={item.pattern}
      />
      <Input
        aria-label={`Frequência da microcolocação ${index + 1}`}
        className={fieldClass}
        disabled={isUpdating}
        onChange={handleField('frequency')}
        placeholder="Frequência / nível"
        required
        value={item.frequency}
      />
      <Textarea
        aria-label={`Exemplo da microcolocação ${index + 1}`}
        className={fieldClass}
        disabled={isUpdating}
        onChange={handleField('example')}
        placeholder="Exemplo prático"
        required
        value={item.example}
      />
      <Input
        aria-label={`Categoria da microcolocação ${index + 1}`}
        className={fieldClass}
        disabled={isUpdating}
        onChange={handleField('category')}
        placeholder="Categoria (opcional)"
        value={item.category}
      />
      <Button
        className="text-destructive hover:bg-destructive/10 h-8 rounded-full px-4"
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="ghost"
      >
        <Trash2 aria-hidden="true" className="mr-1.5 size-3.5 shrink-0" />
        Remover microcolocação
      </Button>
    </div>
  )
}

export default function ChunkAdditionalFields({
  isEditing,
  isUpdating,
  microCollocations,
  onAddMicroCollocation,
  onMicroCollocationChange,
  onRemoveMicroCollocation,
  onVisuospatialAnchorChange,
  visuospatialAnchor,
}: ChunkAdditionalFieldsProps) {
  function handleAnchorChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onVisuospatialAnchorChange(event.target.value)
  }

  return (
    <section
      aria-label="Memorização e colocações"
      className="grid gap-4 md:grid-cols-2"
    >
      <div className="bg-card space-y-2 rounded-2xl p-5">
        <h2 className="text-text-tertiary text-xs font-semibold tracking-wide uppercase">
          Âncora visuoespacial
        </h2>
        {isEditing ? (
          <Textarea
            aria-label="Âncora visuoespacial mnemônica"
            className={`${fieldClass} text-sm`}
            disabled={isUpdating}
            onChange={handleAnchorChange}
            placeholder="Descreva uma imagem ou cenário para memorizar o chunk."
            value={visuospatialAnchor}
          />
        ) : (
          <p className="text-description-primary text-sm leading-relaxed">
            {visuospatialAnchor || 'Nenhuma âncora visuoespacial cadastrada.'}
          </p>
        )}
      </div>

      <div className="bg-card space-y-3 rounded-2xl p-5">
        <h2 className="text-text-tertiary text-xs font-semibold tracking-wide uppercase">
          Microcolocações
        </h2>

        {microCollocations.length > 0 ? (
          <ul className="space-y-4">
            {microCollocations.map((item, index) => (
              <li key={item.id}>
                <MicroCollocationRow
                  index={index}
                  isEditing={isEditing}
                  isUpdating={isUpdating}
                  item={item}
                  onChange={onMicroCollocationChange}
                  onRemove={onRemoveMicroCollocation}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-description-primary text-sm">
            Nenhuma microcolocação cadastrada.
          </p>
        )}

        {isEditing ? (
          <Button
            className="bg-surface-container hover:bg-surface-container-high h-10 w-full rounded-full"
            disabled={isUpdating}
            onClick={onAddMicroCollocation}
            type="button"
            variant="ghost"
          >
            <Plus aria-hidden="true" className="mr-1.5 size-4" />
            Adicionar microcolocação
          </Button>
        ) : null}
      </div>
    </section>
  )
}
