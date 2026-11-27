'use client'

import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import type { ChunkFilter } from '@/lib/context-detail/chunk-meta'
import { parseReviewDate } from '@/lib/formatted-date'

// Busca sem acento e sem diferenciar maiúsculas.
const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

interface FilterableChunk {
  associativePhoneticMethod?: string | null
  contextExamples?: string[] | null
  exampleSentence?: string | null
  explanationContext?: string | null
  expression: string
  meaning: string[]
  type?: string | null
  usageContext?: string | null
  userProgress?: { nextReviewAt: string | null } | null
}

function matchesFilter(
  chunk: FilterableChunk,
  filter: ChunkFilter,
  endOfToday: Date
) {
  if (filter === 'all') {
    return true
  }
  if (filter === 'today') {
    const nextReviewAt = parseReviewDate(chunk.userProgress?.nextReviewAt)
    return nextReviewAt === null || nextReviewAt <= endOfToday
  }
  return chunk.type === filter
}

function matchesQuery(chunk: FilterableChunk, query: string) {
  if (!query) {
    return true
  }
  const haystack = normalize(
    [
      chunk.expression,
      ...chunk.meaning,
      chunk.associativePhoneticMethod,
      chunk.exampleSentence,
      chunk.explanationContext,
      chunk.usageContext,
      ...(chunk.contextExamples ?? []),
    ].join(' ')
  )
  return haystack.includes(query)
}

export function useChunkFilters<T extends FilterableChunk>(chunks: T[]) {
  const [filter, setFilter] = useState<ChunkFilter>('all')
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  const filteredChunks = useMemo(() => {
    const normalizedQuery = normalize(deferredQuery.trim())
    const endOfToday = new Date()
    endOfToday.setHours(23, 59, 59, 999)

    return chunks.filter(
      (chunk) =>
        matchesFilter(chunk, filter, endOfToday) &&
        matchesQuery(chunk, normalizedQuery)
    )
  }, [chunks, filter, deferredQuery])

  const clearFilters = useCallback(() => {
    setFilter('all')
    setQuery('')
  }, [])

  return {
    clearFilters,
    filter,
    filteredChunks,
    query,
    setFilter,
    setQuery,
  }
}
