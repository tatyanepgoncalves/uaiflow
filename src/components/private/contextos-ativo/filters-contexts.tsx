import { RotateCcw, Search, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { StatusFilter } from '@/hooks/contexts/use-filters-contexts'
import useFiltersContexts, {
  STATUS_LABEL,
} from '@/hooks/contexts/use-filters-contexts'

interface FiltersContextsProps {
  isActive: boolean | null
  searchTerm: string
  setIsActive: (isActive: boolean | null) => void
  setSearchTerm: (searchTerm: string) => void
}

export default function FiltersContexts({
  isActive,
  searchTerm,
  setIsActive,
  setSearchTerm,
}: FiltersContextsProps) {
  const contextsFilters = useFiltersContexts({
    isActive,
    searchTerm,
    setIsActive,
    setSearchTerm,
  })

  return (
    <search className="border-border/90 bg-card/90 rounded-2xl border p-3 shadow-2xs sm:p-3.5 dark:border-zinc-800/90">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="relative min-w-0 sm:col-span-6">
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
          />
          <Input
            aria-label="Buscar contexto"
            className="bg-background/80 border-border/80 h-11 w-full rounded-xl pr-16 pl-10 text-sm focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
            onChange={contextsFilters.handleSearchChange}
            placeholder="Buscar por tema, idioma ou gatilho..."
            ref={contextsFilters.searchInputRef}
            type="search"
            value={searchTerm}
          />
          {searchTerm ? null : (
            <kbd className="bg-muted text-muted-foreground border-border/70 pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border px-1.5 py-0.5 text-[11px] font-medium sm:inline">
              Ctrl K
            </kbd>
          )}
        </div>

        <div className="relative min-w-0 sm:col-span-4">
          <Tag
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2"
          />
          <Select
            onValueChange={contextsFilters.handleStatusChange}
            value={contextsFilters.status}
          >
            <SelectTrigger
              aria-label="Filtrar por status"
              className="bg-background/80 border-border/80 h-11! w-full rounded-xl pl-10 text-sm"
            >
              <SelectValue>{STATUS_LABEL[contextsFilters.status]}</SelectValue>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {(Object.keys(STATUS_LABEL) as StatusFilter[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {STATUS_LABEL[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          className="text-muted-foreground hover:text-foreground h-11 w-full gap-1.5 rounded-xl hover:bg-purple-500/10 sm:col-span-2"
          disabled={!contextsFilters.hasFilters}
          onClick={contextsFilters.handleClear}
          type="button"
          variant="ghost"
        >
          <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
          <span>Limpar</span>
        </Button>
      </div>
    </search>
  )
}
