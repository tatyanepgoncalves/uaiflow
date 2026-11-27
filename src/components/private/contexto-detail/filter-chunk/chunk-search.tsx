'use client'

import { Search } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import { Input } from '@/components/ui/input'

interface ChunkSearchProps {
  onChange: (value: string) => void
  value: string
}

export default function ChunkSearch({ onChange, value }: ChunkSearchProps) {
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
