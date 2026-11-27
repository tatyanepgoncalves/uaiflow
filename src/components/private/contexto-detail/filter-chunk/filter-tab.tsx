'use client'

import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import type { ChunkFilter } from '@/lib/context-detail/chunk-meta'
import { cn } from '@/lib/utils'

interface FilterTabProps {
  count?: number
  id: ChunkFilter
  isActive: boolean
  label: string
  onSelect: (id: ChunkFilter) => void
}

export default function FilterTab({
  count,
  id,
  isActive,
  label,
  onSelect,
}: FilterTabProps) {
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
