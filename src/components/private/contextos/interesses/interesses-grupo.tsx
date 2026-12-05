import { CircleCheck } from 'lucide-react'
import type { ChangeEvent, KeyboardEvent, MouseEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import Disclosure from '../idioma/discloure'

interface InteressesGrupoProps {
  addTitle: string
  customLabel: string
  customPlaceholder: string
  customValue: string
  description: string
  id: string
  items: string[]
  onAdd: () => void
  onCustomChange: (e: ChangeEvent<HTMLInputElement>) => void
  onCustomKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void
  onToggle: (item: string) => void
  selected: string[]
  title: string
}

export default function InteressesGrupo({
  addTitle,
  customLabel,
  customPlaceholder,
  customValue,
  description,
  id,
  items,
  onAdd,
  onCustomChange,
  onCustomKeyDown,
  onToggle,
  selected,
  title,
}: InteressesGrupoProps) {
  function handleChipClick(event: MouseEvent<HTMLButtonElement>) {
    onToggle(event.currentTarget.value)
  }

  return (
    <div className="flex h-80 flex-col justify-between transition-[height] duration-300 has-[[open]]:h-120 md:p-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-10">
          <div className="space-y-1">
            <h3 className="text-heading-primary font-semibold">{title}</h3>
            <p className="text-description-primary text-sm">{description}</p>
          </div>

          <div className="bg-tertiary-100 text-tertiary-700 border-tertiary-300 dark:bg-tertiary-950/40 dark:text-tertiary-400 dark:border-tertiary-500/40 shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            <span>
              {selected.length}{' '}
              {selected.length === 1 ? 'selecionado' : 'selecionados'}
            </span>
          </div>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap gap-2">
          {items.map((item) => {
            const isSelected = selected.includes(item)

            return (
              <button
                aria-pressed={isSelected}
                className={cn(
                  'focus-visible:ring-ring/50 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none',
                  isSelected
                    ? 'border-primary-500 bg-primary-100 text-primary-800 dark:border-secondary-400 dark:bg-secondary-600/30 dark:text-secondary-100'
                    : 'bg-card border-border text-description-primary hover:border-primary-300 hover:bg-surface-container-low dark:border-outline-variant/40 dark:hover:border-secondary-400/60'
                )}
                key={item}
                onClick={handleChipClick}
                type="button"
                value={item}
              >
                {isSelected ? (
                  <CircleCheck
                    aria-hidden="true"
                    className="text-primary-700 dark:text-secondary-400 size-4 shrink-0"
                  />
                ) : null}
                {item}
              </button>
            )
          })}
        </div>
      </div>

      {/* Adicionar novo */}
      <Disclosure title={addTitle}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="space-y-1 sm:col-span-9">
            <Label
              className="text-description-primary text-[11px]"
              htmlFor={`${id}-custom`}
            >
              {customLabel}
            </Label>
            <Input
              id={`${id}-custom`}
              onChange={onCustomChange}
              onKeyDown={onCustomKeyDown}
              placeholder={customPlaceholder}
              value={customValue}
            />
          </div>

          <div className="flex items-end sm:col-span-3">
            <Button
              className="h-10 w-full rounded-md text-white"
              disabled={!customValue.trim()}
              onClick={onAdd}
              type="button"
            >
              Adicionar
            </Button>
          </div>
        </div>
      </Disclosure>
    </div>
  )
}
