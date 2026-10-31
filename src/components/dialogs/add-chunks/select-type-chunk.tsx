import { Check } from 'lucide-react'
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
  return (
    <div className="space-y-2">
      <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
        Tipo de Estrutura
      </Label>
      <div className="flex flex-wrap items-center gap-2">
        {typeChunks.map((chunk) => {
          const isSelected = selectedType === chunk.value
          return (
            <button
              className={cn(
                'rounded-full border flex items-center gap-2 px-3.5 py-1.5 font-semibold text-xs transition-all',
                isSelected
                  ? 'border-[#551EE7] bg-[#551EE7] text-white shadow-xs dark:border-[#7A52FF] dark:bg-[#7A52FF]'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80'
              )}
              key={chunk.value}
              onClick={() => setSelectedType(chunk.value)}
              type="button"
            >
              <p>{chunk.label}</p>
              {isSelected && <Check className='w-3 h-3 shrink-0' />}
            </button>
          )
        })}
      </div>

      {error ? (
        <p className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
