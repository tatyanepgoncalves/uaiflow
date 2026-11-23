import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { typeChunks } from '@/types/chunks'

interface FilterChunksProps {
  clearFilters: () => void
  expression: string
  hasActiveFilters: boolean
  setExpression: (value: string) => void
  setType: (value: (typeof typeChunks)[number]['value'] | '') => void
  type: (typeof typeChunks)[number]['value'] | ''
}

export default function FilterChunks({
  clearFilters,
  expression,
  hasActiveFilters,
  setExpression,
  setType,
  type,
}: FilterChunksProps) {
  const handleExpressionChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setExpression(event.target.value),
    [setExpression]
  )

  const handleTypeChange = useCallback(
    (value: string | null) => {
      const selectedType = typeChunks.find(
        (chunkType) => chunkType.value === value
      )
      setType(selectedType?.value ?? '')
    },
    [setType]
  )

  return (
    <details className="group border-border bg-card rounded-2xl border shadow-sm dark:border-white/10">
      <summary className="flex cursor-pointer list-none items-center gap-2 p-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <SlidersHorizontal aria-hidden="true" className="text-primary size-4" />
        <span>Filtros opcionais</span>
        <ChevronDown
          aria-hidden="true"
          className="text-muted-foreground ml-auto size-4 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="border-border grid gap-4 border-t p-4 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.6fr)_auto] dark:border-white/10">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          />
          <Input
            aria-label="Filtrar por expressão"
            className="h-10 pl-10"
            onChange={handleExpressionChange}
            placeholder="Buscar expressão..."
            type="search"
            value={expression}
          />
        </div>

        <Select onValueChange={handleTypeChange} value={type || 'all'}>
          <SelectTrigger
            aria-label="Filtrar por tipo"
            className="h-10! w-full max-w-none"
          >
            <SelectValue placeholder="Todos os tipos" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os tipos</SelectItem>
            {typeChunks.map((chunkType) => (
              <SelectItem key={chunkType.value} value={chunkType.value}>
                {chunkType.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          className="h-10"
          disabled={!hasActiveFilters}
          onClick={clearFilters}
          type="button"
          variant="outline"
        >
          <RotateCcw aria-hidden="true" />
          Limpar filtros
        </Button>
      </div>
    </details>
  )
}
