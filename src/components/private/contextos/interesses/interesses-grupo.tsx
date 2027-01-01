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
    <div className="border-border/80 bg-muted/25 flex h-full flex-col justify-between gap-6 rounded-2xl border p-4 sm:p-5 dark:border-zinc-800/80 dark:bg-zinc-900/35">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <h3 className="font-heading text-card-foreground text-base font-bold tracking-tight sm:text-lg">
              {title}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              {description}
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-bold whitespace-nowrap text-purple-800 tabular-nums dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
            {selected.length}{' '}
            {selected.length === 1 ? 'selecionado' : 'selecionados'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {items.map((item) => {
            const isSelected = selected.includes(item)

            return (
              <button
                aria-pressed={isSelected}
                className={cn(
                  'focus-visible:ring-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all outline-none focus-visible:ring-2 sm:text-sm',
                  isSelected
                    ? 'border-purple-600/60 bg-purple-500/12 text-purple-950 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-violet-100'
                    : 'border-border/80 bg-card text-muted-foreground hover:text-foreground hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'
                )}
                key={item}
                onClick={handleChipClick}
                type="button"
                value={item}
              >
                {isSelected ? (
                  <CircleCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 text-purple-600 dark:text-violet-300"
                  />
                ) : null}
                <span>{item}</span>
              </button>
            )
          })}
        </div>
      </div>

      <Disclosure title={addTitle}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="space-y-1.5 sm:col-span-9">
            <Label
              className="text-muted-foreground text-xs font-semibold"
              htmlFor={`${id}-custom`}
            >
              {customLabel}
            </Label>
            <Input
              className="bg-background/80 border-border/80 h-10 rounded-xl text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:text-sm"
              id={`${id}-custom`}
              onChange={onCustomChange}
              onKeyDown={onCustomKeyDown}
              placeholder={customPlaceholder}
              value={customValue}
            />
          </div>

          <div className="flex items-end sm:col-span-3">
            <Button
              className="h-10 w-full cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-violet-600 text-xs font-semibold text-white shadow-2xs transition hover:from-purple-700 hover:to-violet-700 disabled:opacity-50 sm:text-sm"
              disabled={!customValue.trim()}
              nativeButton={false}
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
