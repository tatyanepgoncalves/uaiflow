// chunk-additional-fields.tsx

import { BookOpenText, MapPin, Plus, Trash2 } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { MicroCollocationDraft } from '../hooks/create-chunk-draft'

type MicroCollocationField = keyof Omit<MicroCollocationDraft, 'id'>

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
  const handlePatternChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) =>
      onChange(index, 'pattern', event.target.value),
    [index, onChange]
  )
  const handleFrequencyChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) =>
      onChange(index, 'frequency', event.target.value),
    [index, onChange]
  )
  const handleExampleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) =>
      onChange(index, 'example', event.target.value),
    [index, onChange]
  )
  const handleCategoryChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) =>
      onChange(index, 'category', event.target.value),
    [index, onChange]
  )
  const handleRemove = useCallback(() => onRemove(index), [index, onRemove])

  if (!isEditing) {
    return (
      <div className="grid gap-x-4 space-y-1.5 text-sm text-zinc-700 sm:grid-cols-2 dark:text-zinc-300">
        <p>
          <strong className="font-semibold text-zinc-900 dark:text-zinc-50">
            Padrão:
          </strong>{' '}
          {item.pattern}
        </p>
        <p>
          <strong className="font-semibold text-zinc-900 dark:text-zinc-50">
            Frequência:
          </strong>{' '}
          {item.frequency}
        </p>
        <p className="sm:col-span-2">
          <strong className="font-semibold text-zinc-900 dark:text-zinc-50">
            Exemplo:
          </strong>{' '}
          {item.example}
        </p>
        {item.category ? (
          <p className="sm:col-span-2">
            <strong className="font-semibold text-zinc-900 dark:text-zinc-50">
              Categoria:
            </strong>{' '}
            {item.category}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className="space-y-2.5">
      <Input
        aria-label={`Padrão da microcolocação ${index + 1}`}
        disabled={isUpdating}
        onChange={handlePatternChange}
        placeholder="Padrão Lexical (ex: make a decision)"
        required
        value={item.pattern}
      />
      <Input
        aria-label={`Frequência da microcolocação ${index + 1}`}
        disabled={isUpdating}
        onChange={handleFrequencyChange}
        placeholder="Frequência / Nível"
        required
        value={item.frequency}
      />
      <Textarea
        aria-label={`Exemplo da microcolocação ${index + 1}`}
        disabled={isUpdating}
        onChange={handleExampleChange}
        placeholder="Exemplo Prático"
        required
        value={item.example}
      />
      <Input
        aria-label={`Categoria da microcolocação ${index + 1}`}
        disabled={isUpdating}
        onChange={handleCategoryChange}
        placeholder="Categoria (opcional)"
        value={item.category}
      />
      <Button
        className="mt-1 h-8 w-fit self-end px-4"
        disabled={isUpdating}
        onClick={handleRemove}
        type="button"
        variant="destructive"
      >
        <Trash2 className="shrinkage-0 mr-1.5 size-3.5" />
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
  const handleVisuospatialAnchorChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) =>
      onVisuospatialAnchorChange(event.target.value),
    [onVisuospatialAnchorChange]
  )

  return (
    <section className="grid gap-x-6 gap-y-5 space-y-5 border-zinc-100 border-t pt-4 md:grid-cols-2 dark:border-white/5">
      {/* Âncora Visuoespacial */}
      <div className="space-y-3 rounded-xl border border-zinc-100 bg-zinc-50 p-5 dark:border-white/5 dark:bg-zinc-950">
        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
          <MapPin className="size-5 shrink-0" strokeWidth={2.5} />
          <h2 className="font-bold text-sm text-zinc-700 uppercase tracking-wide dark:text-zinc-200">
            Âncora Visuoespacial (Mnemônico)
          </h2>
        </div>
        {isEditing ? (
          <Textarea
            aria-label="Âncora visuoespacial mnemônica"
            className="border-zinc-200 text-sm dark:border-white/10 dark:bg-zinc-900"
            disabled={isUpdating}
            onChange={handleVisuospatialAnchorChange}
            placeholder="Descreva uma imagem ou cenário para memorizar o chunk."
            value={visuospatialAnchor}
          />
        ) : (
          <p className="text-sm text-zinc-700 md:text-md dark:text-zinc-300">
            {visuospatialAnchor || 'Nenhuma âncora visuoespacial cadastrada.'}
          </p>
        )}
      </div>

      {/* Microcolocações */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
          <BookOpenText className="size-5 shrink-0" strokeWidth={2.5} />
          <h2 className="font-bold text-sm text-zinc-700 uppercase tracking-wide dark:text-zinc-200">
            Microcolocações Associadas
          </h2>
        </div>

        {microCollocations.length ? (
          <ul className="space-y-3">
            {microCollocations.map((item, index) => (
              <li
                className="space-y-2 rounded-lg border border-zinc-200 bg-white p-4 dark:border-white/5 dark:bg-zinc-900"
                key={item.id}
              >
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
          <p className="text-sm text-zinc-700 md:text-md dark:text-zinc-300">
            Nenhuma microcolocação cadastrada.
          </p>
        )}

        {isEditing ? (
          <Button
            className="h-10 w-full border-zinc-300 dark:border-white/10"
            disabled={isUpdating}
            onClick={onAddMicroCollocation}
            type="button"
            variant="outline"
          >
            <Plus className="shrinkage-0 mr-1.5 size-4" />
            Adicionar microcolocação
          </Button>
        ) : null}
      </div>
    </section>
  )
}
