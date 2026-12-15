import { BookmarkCheck } from 'lucide-react'
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export default function DialogHeaderChunk() {
  return (
    <DialogHeader className="flex flex-row items-center gap-3.5 space-y-0 text-left">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/10 text-purple-700 sm:size-12 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
        <BookmarkCheck aria-hidden="true" className="size-5 sm:size-6" />
      </div>

      <div className="min-w-0 space-y-0.5">
        <DialogTitle className="font-heading text-card-foreground text-lg font-extrabold tracking-tight sm:text-xl">
          Novo Chunk de Aprendizagem
        </DialogTitle>
        <DialogDescription className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
          Adicione uma expressão, phrasal verb ou collocation para a revisão
          espaçada.
        </DialogDescription>
      </div>
    </DialogHeader>
  )
}
