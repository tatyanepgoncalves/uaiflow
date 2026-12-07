import { RotateCcw, Search } from 'lucide-react'
import type { ChangeEvent } from 'react'
import AddChunks from '@/components/dialogs/add-chunks/add-chunks'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { typeChunks } from '@/types/chunks'

const ALL = 'all'

type ChunkTypeValue = (typeof typeChunks)[number]['value']

interface FilterChunksProps {
  clearFilters: () => void
  expression: string
  hasActiveFilters: boolean
  languageId: string
  setExpression: (value: string) => void
  setType: (value: ChunkTypeValue | '') => void
  type: ChunkTypeValue | ''
  userContextSlug: string
}

export default function FilterChunks({
  clearFilters,
  expression,
  hasActiveFilters,
  setExpression,
  setType,
  type,
  languageId,
  userContextSlug,
}: FilterChunksProps) {
  const selectedLabel =
    typeChunks.find((item) => item.value === type)?.label ?? 'Todos os tipos'

  function handleExpressionChange(event: ChangeEvent<HTMLInputElement>) {
    setExpression(event.target.value)
  }

  function handleTypeChange(value: string | null) {
    const selected = typeChunks.find((item) => item.value === value)
    setType(selected?.value ?? '')
  }

  return (
    <search className="grid items-center gap-3 sm:grid-cols-12">
      <div
        className={cn(
          'relative',
          hasActiveFilters ? 'sm:col-span-6' : 'sm:col-span-7'
        )}
      >
        <Search
          aria-hidden="true"
          className="text-description-primary pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
        />
        <Input
          aria-label="Filtrar por expressão"
          className="bg-card h-11 border-transparent pl-10"
          onChange={handleExpressionChange}
          placeholder="Buscar expressão..."
          type="search"
          value={expression}
        />
      </div>

      <div className={cn(hasActiveFilters ? 'sm:col-span-3' : 'sm:col-span-3')}>
        <Select onValueChange={handleTypeChange} value={type || ALL}>
          <SelectTrigger
            aria-label="Filtrar por tipo"
            className="bg-card h-11! w-full max-w-100"
          >
            <SelectValue>{selectedLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Todos os tipos</SelectItem>
            {typeChunks.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div
        className={cn(
          'flex items-center justify-end gap-2',
          hasActiveFilters ? 'sm:col-span-3' : 'sm:col-span-2'
        )}
      >
        {hasActiveFilters ? (
          <Button
            className="text-muted-foreground hover:text-foreground h-11 shrink-0 rounded-md px-3"
            onClick={clearFilters}
            type="button"
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Limpar
          </Button>
        ) : null}

        <AddChunks
          classname={cn(
            'shrink-0 rounded-md',
            hasActiveFilters ? 'w-auto' : 'w-full'
          )}
          languageId={languageId}
          userContextSlug={userContextSlug}
        />
      </div>
    </search>
  )
}
