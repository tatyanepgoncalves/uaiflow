import { RotateCcw, Search, Tag } from 'lucide-react'
import { type ChangeEvent, useCallback, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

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
  const searchInputRef = useRef<HTMLInputElement>(null)

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setSearchTerm(event.target.value),
    [setSearchTerm]
  )
  const handleClearFilters = useCallback(() => {
    setSearchTerm('')
    setIsActive(null)
  }, [setIsActive, setSearchTerm])
  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])
  const handleActiveChange = useCallback(
    (value: string | null) => {
      if (value === 'Todos') {
        setIsActive(null)
        return
      }
      if (value === 'Ativos') {
        setIsActive(true)
        return
      }
      if (value === 'Incubados') {
        setIsActive(false)
      }
    },
    [setIsActive]
  )
  let activeFilterValue = 'Todos'
  if (isActive === true) {
    activeFilterValue = 'Ativos'
  }
  if (isActive === false) {
    activeFilterValue = 'Incubados'
  }

  return (
    <div className="grid w-full gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4 lg:grid-cols-[minmax(0,2fr)_minmax(12rem,1fr)_auto] dark:border-white/10">
      <div className="relative flex min-w-0 items-center">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
        />
        <Input
          aria-label="Buscar contexto"
          className="h-11 w-full rounded-xl border-border bg-background pr-3 pl-10 transition-colors hover:bg-accent/50 dark:border-white/10"
          onChange={handleSearchChange}
          placeholder="Buscar por tema, idioma ou gatilho..."
          ref={searchInputRef}
          type="text"
          value={searchTerm}
        />
        <kbd className="pointer-events-none absolute right-3 hidden rounded border border-border bg-muted px-1.5 py-0.5 text-muted-foreground text-xs sm:inline">
          Ctrl K
        </kbd>
      </div>
      <div className="relative flex min-w-0 items-center">
        <Tag
          aria-hidden="true"
          className="pointer-events-none absolute left-3 z-10 size-4 text-foreground"
        />
        <Select onValueChange={handleActiveChange} value={activeFilterValue}>
          <SelectTrigger
            aria-label="Filtrar por status"
            className="h-11! w-full max-w-none rounded-xl border-border bg-background pr-3 pl-10 dark:border-white/10"
          >
            <SelectValue placeholder="Todos" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="Todos">Todos</SelectItem>
            <SelectItem value="Ativos">Ativos</SelectItem>
            <SelectItem value="Incubados">Incubados</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button
        className="h-11 rounded-xl"
        disabled={!searchTerm.trim() && isActive === null}
        onClick={handleClearFilters}
        type="button"
        variant="outline"
      >
        <RotateCcw aria-hidden="true" />
        Limpar filtros
      </Button>
    </div>
  )
}
