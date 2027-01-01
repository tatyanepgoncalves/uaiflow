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
    <search className="border-border/90 bg-card/90 rounded-2xl border p-3 shadow-2xs sm:p-3.5 dark:border-zinc-800/90">
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
        <div
          className={cn(
            'relative min-w-0',
            hasActiveFilters
              ? 'sm:col-span-6 lg:col-span-6'
              : 'sm:col-span-7 lg:col-span-7'
          )}
        >
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
          />
          <Input
            aria-label="Filtrar por expressão"
            className="bg-background/80 border-border/80 h-11 w-full rounded-xl pl-10 text-sm focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
            onChange={handleExpressionChange}
            placeholder="Buscar expressão ou chunk..."
            type="search"
            value={expression}
          />
        </div>

        <div
          className={cn(
            'min-w-0',
            hasActiveFilters ? 'sm:col-span-3' : 'sm:col-span-3'
          )}
        >
          <Select onValueChange={handleTypeChange} value={type || ALL}>
            <SelectTrigger
              aria-label="Filtrar por tipo"
              className="bg-background/80 border-border/80 h-11! w-full rounded-xl text-sm"
            >
              <SelectValue>{selectedLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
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
            'flex items-center gap-2',
            hasActiveFilters ? 'sm:col-span-3' : 'sm:col-span-2'
          )}
        >
          {hasActiveFilters ? (
            <Button
              className="text-muted-foreground hover:text-foreground h-11 w-full max-w-35 shrink-0 gap-1.5 rounded-xl px-3 hover:bg-purple-500/10"
              nativeButton={true}
              onClick={clearFilters}
              type="button"
              variant="ghost"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              <span>Limpar</span>
            </Button>
          ) : null}

          {languageId && userContextSlug ? (
            <AddChunks
              classname={cn(
                'h-11 shrink-0 rounded-xl',
                hasActiveFilters ? 'w-auto' : 'w-full'
              )}
              languageId={languageId}
              userContextSlug={userContextSlug}
            />
          ) : null}
        </div>
      </div>
    </search>
  )
}
