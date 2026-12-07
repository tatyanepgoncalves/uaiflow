'use client'

import useChunks from '@/hooks/chunks/use-chunks'
import useListChunks from '@/hooks/chunks/use-list-chunks'
import ChunksLoading from '../chunks-loading'
import ChunksPagination from '../chunks-pagination'
import ChunkItem from './chunk-item'
import FilterChunks from './filter-chunks'
import FilterChunksEmpty from './filter-chunks-empty'
import ListEmpty from './list-empty'

const PAGE_SIZE = 12

interface ChunksProps {
  languageId: string
  userContextSlug: string
}

export default function Chunks({ userContextSlug, languageId }: ChunksProps) {
  const {
    chunks,
    expression,
    isErrorChunks,
    isLoadingChunks,
    setExpression,
    setType,
    type,
  } = useChunks(userContextSlug)

  const { currentChunks, currentPage, handlePageChange, totalPages } =
    useListChunks({ chunks, chunksByPage: PAGE_SIZE })

  const hasActiveFilters = Boolean(expression.trim() || type)
  const isReady = !(isLoadingChunks || isErrorChunks)

  function clearFilters() {
    setExpression('')
    setType('')
  }

  return (
    <section aria-label="Chunks do acervo" className="space-y-6">
      <FilterChunks
        clearFilters={clearFilters}
        expression={expression}
        hasActiveFilters={hasActiveFilters}
        languageId={languageId}
        setExpression={setExpression}
        setType={setType}
        type={type}
        userContextSlug={userContextSlug}
      />

      {isLoadingChunks ? <ChunksLoading /> : null}

      {isErrorChunks ? (
        <p
          className="text-destructive py-16 text-center text-sm font-medium"
          role="alert"
        >
          Não foi possível carregar os chunks.
        </p>
      ) : null}

      {isReady && chunks.length === 0 && hasActiveFilters ? (
        <FilterChunksEmpty clearFilters={clearFilters} />
      ) : null}
      {isReady && chunks.length === 0 && !hasActiveFilters ? (
        <ListEmpty />
      ) : null}

      {isReady && chunks.length > 0 ? (
        <>
          <p
            aria-live="polite"
            className="text-description-primary text-xs tabular-nums"
          >
            {chunks.length} {chunks.length === 1 ? 'expressão' : 'expressões'}
          </p>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {currentChunks.map((chunk) => (
              <li key={chunk.id}>
                <ChunkItem chunk={chunk} />
              </li>
            ))}
          </ul>

          <ChunksPagination
            currentPage={currentPage}
            onPageChange={handlePageChange}
            totalPages={totalPages}
          />
        </>
      ) : null}
    </section>
  )
}
