'use client'

import useChunks from '@/hooks/chunks/use-chunks'
import useListChunks from '@/hooks/chunks/use-list-chunks'
import ChunksPagination from '../chunks-pagination'
import ChunkItem from './chunk-item'

interface ChunksProps {
  userContextSlug: string
}

export default function Chunks({ userContextSlug }: ChunksProps) {
  const { chunks, isErrorChunks, isLoadingChunks } = useChunks(userContextSlug)
  const listHooks = useListChunks({ chunks, chunksByPage: 8 })

  return (
    <section className="">
      {isLoadingChunks ? <div>Carregando chunks...</div> : null}
      {isErrorChunks ? <div>Erro ao carregar chunks.</div> : null}

      {!(isLoadingChunks || isErrorChunks) && chunks.length === 0 ? (
        <div>
          <p>Nenhum chunk encontrado.</p>
        </div>
      ) : null}

      {!(isLoadingChunks || isErrorChunks) && chunks.length > 0 ? (
        <div className="w-full">
          <div className="grid w-full items-center justify-center gap-4 md:grid-cols-2 lg:grid-cols-4">
            {listHooks.currentChunks.map((chunk) => (
              <ChunkItem chunk={chunk} key={chunk.id} />
            ))}
          </div>

          <ChunksPagination
            currentPage={listHooks.currentPage}
            onPageChange={listHooks.handlePageChange}
            totalPages={listHooks.totalPages}
          />
        </div>
      ) : null}
    </section>
  )
}
