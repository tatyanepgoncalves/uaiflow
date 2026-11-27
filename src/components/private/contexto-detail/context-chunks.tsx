'use client'

import { SearchX } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'
import useChunks from '@/hooks/chunks/use-chunks'
import useListChunks from '@/hooks/chunks/use-list-chunks'
import ChunksPagination from '../acervo/chunks/chunks-pagination'
import { ChunkCard } from './chunk-card'
import { ChunkFilterTabs } from './filter-chunk/chunk-filter-tabs'
import ChunkSearch from './filter-chunk/chunk-search'
import { Surface } from './primitives'
import { useChunkFilters } from './use-chunk-filters'

interface ContextChunksProps {
  chunksByToday: number
  userContextSlug: string
}

export default function ContextChunks({
  userContextSlug,
  chunksByToday,
}: ContextChunksProps) {
  const { chunks, isErrorChunks, isLoadingChunks } = useChunks(userContextSlug)
  const { clearFilters, filter, filteredChunks, query, setFilter, setQuery } =
    useChunkFilters(chunks)
  const listHooks = useListChunks({
    chunks: filteredChunks,
    chunksByPage: 6,
  })

  if (isLoadingChunks) {
    return <div>Carregando chunks...</div>
  }

  if (isErrorChunks) {
    return <div>Erro ao carregar chunks</div>
  }

  return (
    <section aria-labelledby="acervo-title" className="space-y-4">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <h2 className="font-heading text-2xl font-bold" id="acervo-title">
            Acervo de Chunks Associados
          </h2>
          <p className="text-muted-foreground text-sm">
            Unidades fraseológicas treinadas para resposta imediata sem tradução
            intermediária.
          </p>
        </div>
        <ChunkFilterTabs
          counts={{ all: chunks.length, today: chunksByToday }}
          filter={filter}
          onFilterChange={setFilter}
        />
      </header>

      <ChunkSearch onChange={setQuery} value={query} />

      {filteredChunks.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {listHooks.currentChunks.map((chunk) => (
              <ChunkCard
                chunk={chunk as ComponentProps<typeof ChunkCard>['chunk']}
                key={chunk.id}
                speechLocale={chunk.expression}
              />
            ))}
          </div>
          <ChunksPagination
            currentPage={listHooks.currentPage}
            onPageChange={listHooks.handlePageChange}
            totalPages={listHooks.totalPages}
          />
        </>
      ) : (
        <Surface className="flex flex-col items-center gap-3 border-dashed p-10 text-center">
          <SearchX
            aria-hidden="true"
            className="text-muted-foreground size-8"
          />
          <p className="text-muted-foreground text-sm">
            Nenhum chunk encontrado para estes filtros.
          </p>
          <Button
            onClick={clearFilters}
            size="sm"
            type="button"
            variant="outline"
          >
            Limpar filtros
          </Button>
        </Surface>
      )}
    </section>
  )
}
