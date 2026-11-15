'use client'

import useChunks from "@/hooks/chunks/use-chunks"
import ChunkItem from "./chunk-item"
import ChunksPagination from "../chunks-pagination"
import useListChunks from "@/hooks/chunks/use-list-chunks"

interface ChunksProps {
  userContextId: string
}

export default function Chunks({ userContextId }: ChunksProps) {
  const {
    chunks,
    isErrorChunks,
    isLoadingChunks,
  } = useChunks(userContextId)
  const listHooks = useListChunks({ chunks })
  
  return (
    <section className="">
      {isLoadingChunks ? <div>Carregando chunks...</div> : null}
      {isErrorChunks ? <div>Erro ao carregar chunks.</div> : null}

      {!isLoadingChunks && !isErrorChunks && chunks.length === 0 ? (
        <div>
            <p>Nenhum chunk encontrado.</p>
        </div>
      ) : null}

      {!isLoadingChunks && !isErrorChunks && chunks.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 items-center justify-center w-full">
            {listHooks.currentChunks.map((chunk) => (
              <ChunkItem key={chunk.id} chunk={chunk} />
            ))}
          </div>

          <ChunksPagination
            currentPage={listHooks.currentPage}
            onPageChange={listHooks.handlePageChange}
            totalPages={listHooks.totalPages}
          />
        </>
      ) : null}
    </section>
  )
}
