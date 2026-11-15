import { Button } from '@/components/ui/button'

interface ChunksPaginationProps {
  currentPage: number
  onPageChange: (page: number) => void
  totalPages: number
}

export default function ChunksPagination({
  currentPage,
  onPageChange,
  totalPages,
}: ChunksPaginationProps) {
  return (
    <nav
      aria-label="Paginação dos chunks"
      className="mt-6 flex items-center justify-center gap-4"
    >
      <Button
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
        variant="outline"
      >
        Anterior
      </Button>
      <span aria-live="polite" className="text-muted-foreground text-sm">
        Página {currentPage}
        {totalPages ? ` de ${totalPages}` : ''}
      </span>
      <Button
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        type="button"
        variant="outline"
      >
        Próxima
      </Button>
    </nav>
  )
}
