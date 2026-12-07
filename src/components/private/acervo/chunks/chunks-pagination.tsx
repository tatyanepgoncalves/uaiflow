import { ChevronLeft, ChevronRight } from 'lucide-react'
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
  if (totalPages <= 1) {
    return null
  }

  function handlePrevious() {
    onPageChange(currentPage - 1)
  }

  function handleNext() {
    onPageChange(currentPage + 1)
  }

  return (
    <nav
      aria-label="Paginação dos chunks"
      className="flex items-center justify-center gap-2"
    >
      <Button
        className="h-10 rounded-full"
        disabled={currentPage <= 1}
        onClick={handlePrevious}
        type="button"
        variant="ghost"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
        Anterior
      </Button>

      <span
        aria-live="polite"
        className="text-description-primary px-2 text-sm tabular-nums"
      >
        Página {currentPage} de {totalPages}
      </span>

      <Button
        className="h-10 rounded-full"
        disabled={currentPage >= totalPages}
        onClick={handleNext}
        type="button"
        variant="ghost"
      >
        Próxima
        <ChevronRight aria-hidden="true" className="size-4" />
      </Button>
    </nav>
  )
}
