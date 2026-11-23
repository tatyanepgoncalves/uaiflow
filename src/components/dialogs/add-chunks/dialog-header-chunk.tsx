import { BookmarkCheck } from 'lucide-react'
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export default function DialogHeaderChunk() {
  return (
    <DialogHeader className="flex flex-row items-center gap-3.5 space-y-0">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E6DEFF] text-[#551EE7] dark:bg-[#551EE7]/20 dark:text-[#a388ff]">
        <BookmarkCheck className="h-6 w-6 shrink-0" />
      </div>

      <div className="space-y-0.5">
        <DialogTitle className="font-serif text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
          Novo Chunk de Aprendizagem
        </DialogTitle>
        <DialogDescription className="text-xs text-zinc-500 dark:text-zinc-400">
          Adicione uma expressão, phrasal verb ou collocation para o algoritmo
          de repetição espaçada (SM-2)
        </DialogDescription>
      </div>
    </DialogHeader>
  )
}
