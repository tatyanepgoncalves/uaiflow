import { Plus } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import type { MicroCollocationDraft } from '../hooks/create-chunk-draft'
import MicroCollocationRow, { fieldClass } from './microcollocation-row'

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
      className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
    >
      <div className="border-border/90 bg-card space-y-3 rounded-3xl border p-5 shadow-2xs sm:p-6 dark:border-zinc-800/90">
        <h2 className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-violet-300">
          Âncora visuoespacial
        </h2>
        {isEditing ? (
          <Textarea
            aria-label="Âncora visuoespacial mnemônica"
            className={`${fieldClass} min-h-28 resize-none`}
            disabled={isUpdating}
            onChange={handleAnchorChange}
            placeholder="Descreva uma imagem ou cenário para memorizar o chunk."
            value={visuospatialAnchor}
          />
        ) : (
          <p className="text-muted-foreground text-sm leading-relaxed">
            {visuospatialAnchor || 'Nenhuma âncora visuoespacial cadastrada.'}
          </p>
        )}
      </div>

      <div className="border-border/90 bg-card space-y-3.5 rounded-3xl border p-5 shadow-2xs sm:p-6 dark:border-zinc-800/90">
        <h2 className="text-xs font-bold tracking-wider text-purple-700 uppercase dark:text-violet-300">
          Microcolocações
        </h2>

        {microCollocations.length > 0 ? (
          <ul className="space-y-3">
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
          <p className="text-muted-foreground text-sm">
            Nenhuma microcolocação cadastrada.
          </p>
        )}

        {isEditing ? (
          <Button
            className="border-border/90 h-10 w-full cursor-pointer gap-1.5 rounded-xl text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10 sm:text-sm"
            disabled={isUpdating}
            onClick={onAddMicroCollocation}
            type="button"
            variant="outline"
          >
            <Plus aria-hidden="true" className="size-4 shrink-0" />
            <span>Adicionar microcolocação</span>
          </Button>
        ) : null}
      </div>
    </section>
  )
}
