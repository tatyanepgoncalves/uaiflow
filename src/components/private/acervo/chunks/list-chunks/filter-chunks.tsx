import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { type ChangeEvent, useCallback } from 'react'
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
    <details className="group rounded-2xl border border-border bg-card shadow-sm dark:border-white/10">
      <summary className="flex cursor-pointer list-none items-center gap-2 p-4 font-medium text-sm [&::-webkit-details-marker]:hidden">
        <SlidersHorizontal aria-hidden="true" className="size-4 text-primary" />
        <span>Filtros opcionais</span>
        <ChevronDown
          aria-hidden="true"
          className="ml-auto size-4 text-muted-foreground transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="grid gap-4 border-border border-t p-4 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.6fr)_auto] dark:border-white/10">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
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
