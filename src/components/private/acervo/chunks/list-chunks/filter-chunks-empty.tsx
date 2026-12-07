// filter-chunks-empty.tsx
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FilterChunksEmptyProps {
  clearFilters: () => void
}

export default function FilterChunksEmpty({
  clearFilters,
}: FilterChunksEmptyProps) {
  return (
    <div className="flex min-h-[40dvh] flex-col items-center justify-center gap-4 text-center">
      <div className="max-w-md space-y-1.5">
        <h2 className="font-heading text-heading-primary text-lg font-bold">
          Nenhum resultado encontrado
        </h2>
        <p className="text-description-primary text-sm">
          Tente alterar os filtros ou limpe-os para ver todos os chunks.
        </p>
      </div>
      <Button
        className="h-11 rounded-full"
        onClick={clearFilters}
        type="button"
        variant="ghost"
      >
        <RotateCcw aria-hidden="true" className="mr-2 size-4" />
        Limpar filtros
      </Button>
    </div>
  )
}
