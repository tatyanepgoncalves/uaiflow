'use client'

import type { ChunkFilter } from '@/lib/context-detail/chunk-meta'
import { CHUNK_FILTERS } from '@/lib/context-detail/chunk-meta'
import FilterTab from './filter-tab'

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
