import type { ChangeEvent } from 'react'
import { useEffect, useRef } from 'react'

export type StatusFilter = 'all' | 'active' | 'incubating'

export const STATUS_LABEL: Record<StatusFilter, string> = {
  all: 'Todos',
  active: 'Ativos',
  incubating: 'Incubados',
}

export const STATUS_TO_VALUE: Record<StatusFilter, boolean | null> = {
  all: null,
  active: true,
  incubating: false,
}

export function toFilter(isActive: boolean | null): StatusFilter {
  if (isActive === true) {
    return 'active'
  }
  if (isActive === false) {
    return 'incubating'
  }
  return 'all'
}

interface UseFiltersContextsProps {
  isActive: boolean | null
  searchTerm: string
  setIsActive: (isActive: boolean | null) => void
  setSearchTerm: (searchTerm: string) => void
}

export default function useFiltersContexts({
  isActive,
  searchTerm,
  setIsActive,
  setSearchTerm,
}: UseFiltersContextsProps) {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const status = toFilter(isActive)
  const hasFilters = Boolean(searchTerm.trim()) || isActive !== null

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

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  const handleStatusChange = (value: string | null) => {
    if (value && value in STATUS_TO_VALUE) {
      setIsActive(STATUS_TO_VALUE[value as StatusFilter])
    }
  }

  const handleClear = () => {
    setSearchTerm('')
    setIsActive(null)
  }
  return {
    searchInputRef,
    status,
    hasFilters,
    handleSearchChange,
    handleStatusChange,
    handleClear,
  }
}
