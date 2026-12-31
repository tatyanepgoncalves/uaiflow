import { RotateCcw, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FilterChunksEmptyProps {
  clearFilters: () => void
}

export default function FilterChunksEmpty({
  clearFilters,
}: FilterChunksEmptyProps) {
  return (
    <div className="border-border/90 bg-card flex min-h-[36dvh] w-full flex-col items-center justify-center gap-4 rounded-3xl border border-dashed px-6 py-10 text-center dark:border-zinc-800">
      <span className="flex size-12 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
        <SearchX aria-hidden="true" className="size-6" />
      </span>

      <div className="max-w-md space-y-1.5">
        <h2 className="font-heading text-card-foreground text-lg font-bold tracking-tight">
          Nenhum resultado encontrado
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Tente alterar os filtros ou limpe-os para ver todos os blocos de
          frases.
        </p>
      </div>

      <Button
        className="h-10 gap-2 rounded-xl border-purple-500/25 px-4 font-semibold hover:bg-purple-500/10 dark:border-violet-400/25 dark:hover:bg-violet-500/15"
        nativeButton={false}
        onClick={clearFilters}
        type="button"
        variant="outline"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        <span>Limpar filtros</span>
      </Button>
    </div>
  )
}
