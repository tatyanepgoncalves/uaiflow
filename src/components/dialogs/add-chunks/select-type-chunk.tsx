import { Check } from 'lucide-react'
import type { MouseEvent } from 'react'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { typeChunks } from '@/types/chunks'

interface SelectTypeChunkProps {
  error?: string
  selectedType: (typeof typeChunks)[number]['value']
  setSelectedType: (type: (typeof typeChunks)[number]['value']) => void
}

export default function SelectTypeChunk({
  selectedType,
  setSelectedType,
  error,
}: SelectTypeChunkProps) {
  const handleSelectType = (event: MouseEvent<HTMLButtonElement>) => {
    setSelectedType(
      event.currentTarget.dataset.type as SelectTypeChunkProps['selectedType']
    )
  }

  return (
    <div className="space-y-2">
      <Label className="text-foreground text-xs font-semibold" htmlFor="type">
        Tipo de Estrutura
      </Label>

      <div className="flex flex-wrap items-center gap-2">
        {typeChunks.map((chunk) => {
          const isSelected = selectedType === chunk.value
          return (
            <button
              aria-pressed={isSelected}
              className={cn(
                'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                isSelected
                  ? 'border-purple-600 bg-linear-to-r from-purple-600 to-violet-600 text-white shadow-xs'
                  : 'border-border/90 bg-muted/50 text-muted-foreground hover:text-foreground hover:border-purple-500/35 hover:bg-purple-500/10 dark:border-zinc-800'
              )}
              data-type={chunk.value}
              key={chunk.value}
              onClick={handleSelectType}
              type="button"
            >
              <span>{chunk.label}</span>
              {isSelected ? (
                <Check aria-hidden="true" className="size-3.5 shrink-0" />
              ) : null}
            </button>
          )
        })}
      </div>

      {error ? (
        <p className="text-destructive text-xs font-medium" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
