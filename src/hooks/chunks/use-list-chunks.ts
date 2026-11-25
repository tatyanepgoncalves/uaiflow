import { useEffect, useState } from 'react'
import type { ChunkSearchResult } from '@/services/chunks-service'

interface UseListChunksProps {
  chunks: ChunkSearchResult[]
  chunksByPage: number
}

export default function useListChunks({
  chunks,
  chunksByPage,
}: UseListChunksProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const chunksPerPage = chunksByPage
  const totalChunks = chunks.length
  const totalPages = Math.ceil(totalChunks / chunksPerPage)

  useEffect(() => {
    setCurrentPage(1)
  }, [chunks])

  // Cálculo de índices para fatiar o array de itens
  const indexOfLastChunk = currentPage * chunksPerPage
  const indexOfFirstChunk = indexOfLastChunk - chunksPerPage
  const currentChunks = chunks.slice(indexOfFirstChunk, indexOfLastChunk)

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
    }
  }

  return {
    listChunks: chunks,
    currentPage,
    setCurrentPage,
    totalChunks,
    totalPages,
    handlePageChange,

    indexOfFirstChunk,
    indexOfLastChunk,
    currentChunks,
  }
}
