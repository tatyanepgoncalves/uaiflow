import { RotateCcw, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FilterChunksProps {
  clearFilters: () => void
}

export default function FilterChunksEmpty({ clearFilters }: FilterChunksProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center">
      <SearchX aria-hidden="true" className="text-muted-foreground size-10" />
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Nenhum resultado encontrado</h2>
        <p className="text-muted-foreground max-w-md text-sm">
          Tente alterar os filtros ou limpe-os para ver todos os chunks.
        </p>
      </div>
      <Button onClick={clearFilters} type="button" variant="outline">
        <RotateCcw aria-hidden="true" />
        Limpar filtros
      </Button>
    </div>
  )
}
