import { RotateCcw, Search, Tag } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type StatusFilter = 'all' | 'active' | 'incubating'

const STATUS_LABEL: Record<StatusFilter, string> = {
  all: 'Todos',
  active: 'Ativos',
  incubating: 'Incubados',
}

const STATUS_TO_VALUE: Record<StatusFilter, boolean | null> = {
  all: null,
  active: true,
  incubating: false,
}

interface FiltersContextsProps {
  isActive: boolean | null
  searchTerm: string
  setIsActive: (isActive: boolean | null) => void
  setSearchTerm: (searchTerm: string) => void
}

function toFilter(isActive: boolean | null): StatusFilter {
  if (isActive === true) {
    return 'active'
  }
  if (isActive === false) {
    return 'incubating'
  }
  return 'all'
}

export default function FiltersContexts({
  isActive,
  searchTerm,
  setIsActive,
  setSearchTerm,
}: FiltersContextsProps) {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const status = toFilter(isActive)
  const hasFilters = Boolean(searchTerm.trim()) || isActive !== null

  // Ctrl/Cmd + K foca a busca
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchTerm(event.target.value)
  }

  function handleStatusChange(value: string | null) {
    if (value && value in STATUS_TO_VALUE) {
      setIsActive(STATUS_TO_VALUE[value as StatusFilter])
    }
  }

  function handleClear() {
    setSearchTerm('')
    setIsActive(null)
  }

  return (
    <search className="grid gap-3 sm:grid-cols-12">
      <div className="relative sm:col-span-6">
        <Search
          aria-hidden="true"
          className="text-description-primary pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
        />
        <Input
          aria-label="Buscar contexto"
          className="bg-card h-11 border-transparent pr-16 pl-10"
          onChange={handleSearchChange}
          placeholder="Buscar por tema, idioma ou gatilho..."
          ref={searchInputRef}
          type="search"
          value={searchTerm}
        />
        {searchTerm ? null : (
          <kbd className="bg-surface-container text-text-tertiary pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded px-1.5 py-0.5 text-xs sm:inline">
            Ctrl K
          </kbd>
        )}
      </div>

      <div className="relative w-full sm:col-span-4">
        <Tag
          aria-hidden="true"
          className="text-description-primary pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2"
        />
        <Select onValueChange={handleStatusChange} value={status}>
          <SelectTrigger
            aria-label="Filtrar por status"
            className="bg-card h-11! w-full max-w-180 border-transparent pl-10"
          >
            <SelectValue>{STATUS_LABEL[status]}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(STATUS_LABEL) as StatusFilter[]).map((key) => (
              <SelectItem key={key} value={key}>
                {STATUS_LABEL[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        className="h-11 w-full rounded-md sm:col-span-2"
        disabled={!hasFilters}
        onClick={handleClear}
        type="button"
        variant="ghost"
      >
        <RotateCcw aria-hidden="true" className="mr-2 size-4" />
        Limpar
      </Button>
    </search>
  )
}
