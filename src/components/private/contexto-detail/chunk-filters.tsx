'use client'

import { Search } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { ChunkFilter } from '@/lib/context-detail/chunk-meta'
import { CHUNK_FILTERS } from '@/lib/context-detail/chunk-meta'
import { cn } from '@/lib/utils'

interface FilterTabProps {
  count?: number
  id: ChunkFilter
  isActive: boolean
  label: string
  onSelect: (id: ChunkFilter) => void
}

function FilterTab({ count, id, isActive, label, onSelect }: FilterTabProps) {
  const handleClick = useCallback(() => onSelect(id), [id, onSelect])

  return (
    <Button
      aria-pressed={isActive}
      className={cn(
        'h-8 rounded-full px-3 text-xs',
        isActive
          ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
          : 'text-muted-foreground'
      )}
      onClick={handleClick}
      size="sm"
      type="button"
      variant="ghost"
    >
      {label}
      {count === undefined ? '' : ` (${count})`}
    </Button>
  )
}

interface ChunkFilterTabsProps {
  counts: Partial<Record<ChunkFilter, number>>
  filter: ChunkFilter
  onFilterChange: (filter: ChunkFilter) => void
}

export function ChunkFilterTabs({
  counts,
  filter,
  onFilterChange,
}: ChunkFilterTabsProps) {
  return (
    <div
      aria-label="Filtrar por categoria"
      className="border-input bg-card flex flex-wrap items-center gap-1 self-start rounded-full border p-1"
      role="group"
    >
      {CHUNK_FILTERS.map((option) => (
        <FilterTab
          count={counts[option.id]}
          id={option.id}
          isActive={filter === option.id}
          key={option.id}
          label={option.label}
          onSelect={onFilterChange}
        />
      ))}
    </div>
  )
}

interface ChunkSearchProps {
  onChange: (value: string) => void
  value: string
}

export function ChunkSearch({ onChange, value }: ChunkSearchProps) {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value),
    [onChange]
  )

  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
      />
      <Input
        aria-label="Filtrar chunks"
        className="bg-card h-11 rounded-xl pl-10"
        onChange={handleChange}
        placeholder="Filtrar chunks, pronúncias, significados ou exemplos..."
        type="search"
        value={value}
      />
    </div>
  )
}
