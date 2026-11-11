import { Button } from '@/components/ui/button'
import type { Chunks } from '@/types/chunks'

interface ChunksPaginationProps {
  chunks: Chunks[]
  hasNextPage: boolean
  isLoading: boolean
  nextPage: () => void
  page: number
  pagination: any
  previousPage: () => void
}

export default function ChunksPagination({
  isLoading,
  page,
  pagination,
  hasNextPage,
  previousPage,
  nextPage,
  chunks,
}: ChunksPaginationProps) {
  return (
    <>
      {!isLoading && chunks.length > 0 ? (
        <nav
          aria-label="Paginação dos chunks"
          className="mt-6 flex items-center justify-center gap-4"
        >
          <Button disabled={page <= 1} onClick={previousPage} variant="outline">
            Anterior
          </Button>
          <span aria-live="polite" className="text-muted-foreground text-sm">
            Página {page}
            {pagination ? ` de ${pagination.totalPages}` : ''}
          </span>
          <Button disabled={!hasNextPage} onClick={nextPage} variant="outline">
            Próxima
          </Button>
        </nav>
      ) : null}
    </>
  )
}
