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
      className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
    >
      <Button
        className="h-10 gap-1.5 rounded-full border-purple-500/20 px-4 hover:bg-purple-500/10 dark:border-violet-400/20 dark:hover:bg-violet-500/15"
        disabled={currentPage <= 1}
        nativeButton={false}
        onClick={handlePrevious}
        type="button"
        variant="outline"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
        <span>Anterior</span>
      </Button>
      <span
        aria-live="polite"
        className="border-border/80 bg-card text-muted-foreground rounded-full border px-4 py-2 text-xs font-semibold tabular-nums sm:text-sm"
      >
        Página{' '}
        <strong className="text-foreground font-bold">{currentPage}</strong> de{' '}
        <strong className="text-foreground font-bold">{totalPages}</strong>
      </span>

      <Button
        className="h-10 gap-1.5 rounded-full border-purple-500/20 px-4 hover:bg-purple-500/10 dark:border-violet-400/20 dark:hover:bg-violet-500/15"
        disabled={currentPage >= totalPages}
        nativeButton={false}
        onClick={handleNext}
        type="button"
        variant="outline"
      >
        <span>Próxima</span>
        <ChevronRight aria-hidden="true" className="size-4" />
      </Button>
    </nav>
  )
}
